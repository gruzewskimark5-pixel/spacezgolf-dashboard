
CREATE TABLE public.vitals (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  source_module TEXT NOT NULL UNIQUE,
  efficiency_coefficient NUMERIC NOT NULL DEFAULT 0,
  zscore NUMERIC NOT NULL DEFAULT 0,
  signal_status TEXT NOT NULL DEFAULT 'neutral',
  system_timestamp BIGINT NOT NULL DEFAULT (extract(epoch from now()) * 1000)::bigint,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Public RLS: allow reads and upserts without auth (system telemetry)
ALTER TABLE public.vitals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read" ON public.vitals FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON public.vitals FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update" ON public.vitals FOR UPDATE USING (true) WITH CHECK (true);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION public.update_vitals_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER vitals_updated_at
  BEFORE UPDATE ON public.vitals
  FOR EACH ROW
  EXECUTE FUNCTION public.update_vitals_updated_at();

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.vitals;
