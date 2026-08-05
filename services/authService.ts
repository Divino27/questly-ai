import { supabase } from "../lib/supabase";

// Login
export async function login(
  email: string,
  password: string
) {
  const { data, error } =
    await supabase.auth.signInWithPassword({
      email,
      password,
    });

  if (error) throw error;

  return data;
}

// Logout
export async function logout() {
  const { error } =
    await supabase.auth.signOut();

  if (error) throw error;
}

// Get current logged-in user
export async function getCurrentUser() {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) throw error;

  return user;
}

// Get current session
export async function getSession() {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error) throw error;

  return session;
}

// Forgot password
export async function resetPassword(
  email: string
) {
  const { data, error } =
    await supabase.auth.resetPasswordForEmail(
      email,
      {
        redirectTo: `${window.location.origin}/reset-password`,
      }
    );

  if (error) throw error;

  return data;
}