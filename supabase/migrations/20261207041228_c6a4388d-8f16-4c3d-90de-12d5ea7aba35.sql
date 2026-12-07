DROP POLICY IF EXISTS "Public insert invites" ON public.invitations;
DROP POLICY IF EXISTS "Public read active invites" ON public.invitations;
DROP POLICY IF EXISTS "Public update invites" ON public.invitations;
DROP POLICY IF EXISTS "Public insert rsvp" ON public.rsvp_responses;
DROP POLICY IF EXISTS "Public read rsvp" ON public.rsvp_responses;
ALTER TABLE public.invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rsvp_responses ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.invitations FROM anon, authenticated, public;
REVOKE ALL ON public.rsvp_responses FROM anon, authenticated, public;