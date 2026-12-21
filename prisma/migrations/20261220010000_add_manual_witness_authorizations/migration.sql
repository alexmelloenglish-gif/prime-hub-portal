CREATE TABLE "manual_witness_authorizations" (
  "id" TEXT NOT NULL,
  "token_hash" TEXT NOT NULL,
  "source_file_id" TEXT NOT NULL,
  "authorized_by" TEXT NOT NULL,
  "authorized_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "expires_at" TIMESTAMP(3) NOT NULL,
  "consumed_at" TIMESTAMP(3),
  "consumed_by" TEXT,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "manual_witness_authorizations_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "manual_witness_authorizations_token_hash_key"
  ON "manual_witness_authorizations"("token_hash");
CREATE INDEX "manual_witness_authorizations_source_file_id_consumed_at_expires_at_idx"
  ON "manual_witness_authorizations"("source_file_id", "consumed_at", "expires_at");
