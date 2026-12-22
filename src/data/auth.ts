import { supabase } from "../lib/supabase";

export type User = {
	id: string;
	name: string;
};

export async function getCurrentUser(): Promise<User | null> {
	const { data } = await supabase.auth.getSession();
	const user = data.session?.user;
	if (!user) {
		return null;
	}
	const name = user.user_metadata.name ?? user.email?.split("@")[0] ?? "Parent";
	return { id: user.id, name: name };
}

// The name is stored in user_metadata
// if Supabase requires email confirmation the returned session is null
export async function signUp(name: string, email: string, password: string) {
	const { data, error } = await supabase.auth.signUp({email, password, options: { data: { name } }, });
	if (error) throw error;
	return data;
}

export async function logIn(email: string, password: string) {
	const { error } = await supabase.auth.signInWithPassword({ email, password });
	if (error) throw error;
}

export async function logOut() {
	await supabase.auth.signOut();
}