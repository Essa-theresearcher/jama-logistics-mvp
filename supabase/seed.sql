insert into trucks (plate_number, make_model, status) values
('ZAM-2241', 'Volvo FH', 'on_route'),
('ZAM-1187', 'Mercedes Actros', 'available'),
('ZAM-3302', 'MAN TGX', 'available');

insert into drivers (full_name, license_number, phone, status) values
('Mwila Chanda', 'ZM-DL-2241', '+260 97 123 4567', 'on_route'),
('Banda Kaputa', 'ZM-DL-1187', '+260 96 234 5678', 'standby'),
('Phiri Tembo', 'ZM-DL-3302', '+260 95 345 6789', 'available');

insert into clients (company_name, country) values
('Zamcargo Ltd', 'Zambia'),
('MalawiEx', 'Malawi'),
('SA Traders', 'South Africa');

with entities as (
  select
    (select id from clients where company_name = 'Zamcargo Ltd' limit 1) as zamcargo_id,
    (select id from clients where company_name = 'MalawiEx' limit 1) as malawi_id,
    (select id from clients where company_name = 'SA Traders' limit 1) as sa_id,
    (select id from drivers where full_name = 'Mwila Chanda' limit 1) as mwila_id,
    (select id from drivers where full_name = 'Banda Kaputa' limit 1) as banda_id,
    (select id from drivers where full_name = 'Phiri Tembo' limit 1) as phiri_id,
    (select id from trucks where plate_number = 'ZAM-2241' limit 1) as truck1_id,
    (select id from trucks where plate_number = 'ZAM-1187' limit 1) as truck2_id,
    (select id from trucks where plate_number = 'ZAM-3302' limit 1) as truck3_id
)
insert into loads (load_ref, client_id, driver_id, truck_id, origin, destination, amount_zmw, status, departure_date)
select 'JL-2026-001', zamcargo_id, mwila_id, truck1_id, 'Lusaka', 'Dar es Salaam', 14000, 'in_transit', '2026-04-18' from entities
union all
select 'JL-2026-002', malawi_id, banda_id, truck2_id, 'Ndola', 'Lilongwe', 9500, 'pending', '2026-04-22' from entities
union all
select 'JL-2026-003', sa_id, phiri_id, truck3_id, 'Lusaka', 'Johannesburg', 18500, 'delivered', '2026-04-15' from entities;

insert into transactions (type, amount_zmw, category, description, payment_method, transaction_date) values
('income', 18500, 'client_payment', 'SA Traders payment', 'bank_transfer', '2026-04-15'),
('expense', 4200, 'fuel', 'ZAM-2241 Lusaka fill-up', 'cash', '2026-04-18'),
('income', 14000, 'client_payment', 'Zamcargo Ltd payment', 'mobile_money', '2026-04-20'),
('expense', 1800, 'border_fee', 'Chirundu crossing', 'cash', '2026-04-21'),
('expense', 2500, 'driver_allowance', 'Phiri Tembo allowance', 'mobile_money', '2026-04-22'),
('income', 9500, 'client_payment', 'MalawiEx payment', 'bank_transfer', '2026-04-23');
