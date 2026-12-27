alter table profiles add column if not exists nid text;


create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (
    id, name, phone, role, nid,
    division, district, upazila, union_name, exact_location,
    skill, daily_rate, about
  )
  values (
    new.id,
    new.raw_user_meta_data ->> 'name',
    new.raw_user_meta_data ->> 'phone',
    new.raw_user_meta_data ->> 'role',
    new.raw_user_meta_data ->> 'nid',
    new.raw_user_meta_data ->> 'division',
    new.raw_user_meta_data ->> 'district',
    new.raw_user_meta_data ->> 'upazila',
    new.raw_user_meta_data ->> 'union_name',
    new.raw_user_meta_data ->> 'exact_location',
    new.raw_user_meta_data ->> 'skill',
    (new.raw_user_meta_data ->> 'daily_rate')::int,
    new.raw_user_meta_data ->> 'about'
  );
  return new;
end;
$$;
