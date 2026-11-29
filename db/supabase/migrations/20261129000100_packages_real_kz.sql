-- Настоящие товары Казахстана для живого демо (Open Food Facts, 29.11.2026).
-- Только товары, у которых упаковка указана в OFF; остальные добавим после проверки на руках.
insert into public.packages (gtin, name, brand, quantity, material, shape, ai_class, countries, source, verified, raw) values
  ('4870002329319', 'Сокосодержащий напиток «Цитрусовый микс» с экстрактом мяты', 'DaDa', '0,95 л', 'en:composite', 'en:tetra-prisma-aseptic', 'tetra_pak', array['kazakhstan']::text[], 'off', true, '{"packaging": "Tetra Pak, 84 C/PAP"}'::jsonb),
  ('4870003431646', 'Молоко питьевое ультрапастеризованное', 'Айналайын', '1 л', 'en:composite', 'en:gemina-aseptic', 'tetra_pak', array['kazakhstan']::text[], 'off', true, '{"packaging": "84 C/PAP, Gemina Aseptic"}'::jsonb),
  ('4870207314196', 'Живой йогурт питьевой со вкусом лесных ягод', 'FoodMaster', '900 г', 'en:composite', 'en:pure-pak', 'tetra_pak', array['kazakhstan']::text[], 'off', true, '{"packaging": "Elopak Pure-Pak Classic"}'::jsonb),
  ('4870055000043', 'Ряженка', 'FoodMaster', '500 г', 'en:composite', 'en:pure-pak', 'tetra_pak', array['kazakhstan']::text[], 'off', true, '{"packaging": "Elopak Pure-Pak Classic"}'::jsonb),
  ('4870203053266', 'Мороженое пломбир «Aq Ayu»', 'Азия-Холод', '70 г', 'en:pp-5-polypropylene', 'en:cup', 'hard_plastic', array['kazakhstan']::text[], 'off', true, '{"packaging": "Plastic, PP 5"}'::jsonb)
on conflict (gtin) do update set
  name = excluded.name, brand = excluded.brand, quantity = excluded.quantity, material = excluded.material,
  shape = excluded.shape, ai_class = excluded.ai_class, countries = excluded.countries, source = excluded.source,
  verified = excluded.verified, raw = excluded.raw;
