-- CHAT auth bootstrap + safe direct-conversation RPC
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path=public
as $$
declare base_name text; candidate text; suffix integer := 0;
begin
 base_name := lower(regexp_replace(coalesce(new.raw_user_meta_data->>'username', split_part(new.email,'@',1), 'member'), '[^a-zA-Z0-9_]', '', 'g'));
 base_name := left(base_name, 18);
 if length(base_name)<3 then base_name := 'member'; end if;
 candidate := base_name;
 while exists(select 1 from public.profiles where username=candidate) loop
   suffix := suffix + 1; candidate := left(base_name, 18) || suffix::text;
 end loop;
 insert into public.profiles(id,username,display_name)
 values(new.id,candidate,left(coalesce(nullif(new.raw_user_meta_data->>'display_name',''),nullif(new.raw_user_meta_data->>'username',''),candidate),50))
 on conflict(id) do nothing;
 return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

create or replace function public.start_direct_conversation(other_user uuid)
returns uuid language plpgsql security definer set search_path=public
as $$
declare existing_id uuid; new_id uuid;
begin
 if auth.uid() is null or other_user is null or other_user=auth.uid() then raise exception 'Invalid user'; end if;
 if exists(select 1 from public.blocks where (blocker_id=auth.uid() and blocked_id=other_user) or (blocker_id=other_user and blocked_id=auth.uid())) then raise exception 'This conversation is not available'; end if;
 select c.id into existing_id from public.conversations c
 where c.kind='direct'
 and exists(select 1 from public.conversation_members m where m.conversation_id=c.id and m.user_id=auth.uid())
 and exists(select 1 from public.conversation_members m where m.conversation_id=c.id and m.user_id=other_user)
 and (select count(*) from public.conversation_members m where m.conversation_id=c.id)=2
 limit 1;
 if existing_id is not null then return existing_id; end if;
 insert into public.conversations(kind,created_by) values('direct',auth.uid()) returning id into new_id;
 insert into public.conversation_members(conversation_id,user_id,role) values(new_id,auth.uid(),'owner'),(new_id,other_user,'member');
 return new_id;
end; $$;
revoke all on function public.start_direct_conversation(uuid) from public;
grant execute on function public.start_direct_conversation(uuid) to authenticated;

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$ begin new.edited_at=now(); return new; end $$;
create index if not exists friendships_addressee_status_idx on public.friendships(addressee_id,status);
create index if not exists notifications_user_created_idx on public.notifications(user_id,created_at desc);
create index if not exists conversation_members_user_idx on public.conversation_members(user_id,conversation_id);
