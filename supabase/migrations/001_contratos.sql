-- Tabela de contratos gerados
CREATE TABLE contratos (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id         UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  categoria       TEXT        NOT NULL,
  dados_formulario JSONB      NOT NULL,
  conteudo        TEXT        NOT NULL,
  pago            BOOLEAN     NOT NULL DEFAULT FALSE,
  stripe_session_id TEXT,
  criado_em       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  atualizado_em   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Índice para buscar contratos do usuário
CREATE INDEX contratos_user_id_idx ON contratos (user_id, criado_em DESC);

-- Atualiza atualizado_em automaticamente
CREATE OR REPLACE FUNCTION set_atualizado_em()
RETURNS TRIGGER AS $$
BEGIN
  NEW.atualizado_em = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_atualizado_em
  BEFORE UPDATE ON contratos
  FOR EACH ROW EXECUTE FUNCTION set_atualizado_em();

-- RLS: usuário só vê/altera os próprios contratos
ALTER TABLE contratos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "usuario_acessa_proprios_contratos"
  ON contratos FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
