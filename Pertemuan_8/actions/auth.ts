
"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function registerAction(
  prevState: { error?: string } | undefined,
  formData: FormData
) {
  const name = (formData.get("name") as string)?.trim();
  const nim = (formData.get("nim") as string)?.trim();
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const password = formData.get("password") as string;

  // Validasi kolom wajib
  if (!name || !nim || !email || !password) {
    return { error: "Semua kolom wajib diisi!" };
  }

  // Validasi NIM (7 digit)
  if (!/^\d{7}$/.test(nim)) {
    return { error: "NIM harus terdiri dari 7 digit angka!" };
  }

  // Validasi format email
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Format email tidak valid!" };
  }

  // Validasi password
  if (password.length < 6) {
    return { error: "Password minimal 6 karakter!" };
  }

  // Cek email duplikat
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    return { error: "Email sudah terdaftar! Silakan gunakan email lain." };
  }

  // Cek NIM duplikat
  const existingNim = await prisma.user.findFirst({
    where: { nim },
  });

  if (existingNim) {
    return { error: "NIM sudah terdaftar! Gunakan NIM yang berbeda." };
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Simpan user ke database
  await prisma.user.create({
    data: {
      name,
      nim,
      email,
      password: hashedPassword,
    },
  });

  redirect("/login");
}


export async function loginAction(
  prevState: { error?: string } | undefined,
  formData: FormData
) {
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const password = formData.get("password") as string;

  // Validasi kolom login
  if (!email || !password) {
    return { error: "Email dan password wajib diisi!" };
  }

  // Cari user berdasarkan email
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return { error: "Email tidak ditemukan dalam sistem!" };
  }

  // Cek password
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return { error: "Password yang Anda masukkan salah!" };
  }

  // Membuat session
  const sessionPayload = JSON.stringify({
    id: user.id,
    name: user.name,
    nim: user.nim,
    email: user.email,
    role: user.role,
    loginAt: new Date().toISOString(),
  });

  const cookieStore = await cookies();

  cookieStore.set("praktikum_session", sessionPayload, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    path: "/",
  });

  redirect("/dashboard");
}


export async function logoutAction() {
  const cookieStore = await cookies();

  cookieStore.delete("praktikum_session");

  redirect("/login");
}
