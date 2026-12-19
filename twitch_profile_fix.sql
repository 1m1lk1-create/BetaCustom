-- Выполнить ОДИН РАЗ в Supabase → SQL Editor → Run.
-- Обновляет функцию, создающую запись в public.profiles при регистрации,
-- так чтобы она работала и для входа через Twitch (а не только логин/пароль).
--
-- Если у вас уже есть своя функция handle_new_user — посмотрите её текущее
-- определение (Database → Functions) и просто добавьте туда COALESCE ниже,
-- вместо того чтобы использовать этот файл целиком.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, name, role, created)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'username',       -- обычная регистрация логин/пароль
      new.raw_user_meta_data->>'preferred_username', -- Twitch OAuth
      new.raw_user_meta_data->>'nickname',
      new.raw_user_meta_data->>'full_name',
      new.raw_user_meta_data->>'name',
      split_part(new.email, '@', 1)
    ),
    case when (select count(*) from public.profiles) = 0 then 'owner' else 'user' end,
    now()
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

-- Пересоздаём триггер на всякий случай (если он уже был — ничего не ломается)
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
