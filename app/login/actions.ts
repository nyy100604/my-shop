'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

// 示範用的寫死測試帳號，僅供開發階段使用，正式環境請改接真實後端
const DEMO_EMAIL = 'demo@my-shop.test'
const DEMO_PASSWORD = 'password123'

export type LoginState = {
  error?: string
  email?: string
}

export async function login(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')
  const remember = formData.get('remember') === 'on'

  // 伺服器端再次驗證，不信任前端檢查
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: '請輸入有效的 Email', email }
  }
  if (!password) {
    return { error: '請輸入密碼', email }
  }
  if (email !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
    return { error: '帳號或密碼錯誤', email }
  }

  // 假 session cookie，僅為示範，不具安全性
  const cookieStore = await cookies()
  cookieStore.set('session', 'demo-session', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    // 勾選「記住我」時保留 30 天，否則為瀏覽器工作階段 cookie
    maxAge: remember ? 60 * 60 * 24 * 30 : undefined,
  })

  redirect('/orders')
}
