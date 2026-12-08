import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { BookOpen, Lock } from 'lucide-react'
import { toast } from 'sonner'
import { PageMeta } from '@/components/common/PageMeta'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/primitives'
import { useAuth } from '@/context/useAuth'

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type LoginFormValues = z.infer<typeof loginSchema>

export function AdminLoginPage() {
  const { signIn, isFirebaseLive } = useAuth()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = async (values: LoginFormValues) => {
    setSubmitting(true)
    try {
      await signIn(values.email, values.password)
      toast.success('Signed in to Admin Console')
      navigate('/admin/dashboard')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Authentication failed'
      toast.error(msg)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageMeta title="Admin Sign In" />
      <div className="flex min-h-screen items-center justify-center bg-offwhite px-4 py-12">
        <Card className="w-full max-w-md border-stone-strong">
          <CardHeader className="text-center">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-wine text-white">
              <BookOpen className="h-5 w-5" />
            </div>
            <CardTitle className="text-2xl">Madhyavarti Staff Portal</CardTitle>
            <CardDescription>
              Sign in with an authorized Firebase administrator or staff account.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!isFirebaseLive ? (
              <div className="mb-4 rounded-lg border border-marigold/50 bg-marigold-soft p-3 text-xs text-marigold-ink">
                Connect Firebase credentials in <code>.env.local</code> to enable staff sign-in.
              </div>
            ) : null}

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="admin-email">Staff Email</Label>
                <Input
                  id="admin-email"
                  type="email"
                  placeholder="staff@example.com"
                  {...form.register('email')}
                />
                {form.formState.errors.email ? (
                  <p className="text-xs text-red-700">{form.formState.errors.email.message}</p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="admin-password">Password</Label>
                <Input
                  id="admin-password"
                  type="password"
                  placeholder="••••••••"
                  {...form.register('password')}
                />
                {form.formState.errors.password ? (
                  <p className="text-xs text-red-700">{form.formState.errors.password.message}</p>
                ) : null}
              </div>

              <Button type="submit" className="w-full" disabled={submitting}>
                <Lock className="h-4 w-4" />
                {submitting ? 'Authenticating...' : 'Sign In to Admin'}
              </Button>
            </form>

            <div className="mt-5 space-y-2 text-center">
              <p className="text-[11px] text-warm-grey">
                Staff access is subject to our{' '}
                <Link to="/privacy-policy" className="text-wine underline">
                  Privacy Policy
                </Link>
                .
              </p>
              <Link to="/" className="inline-block text-xs font-medium text-warm-grey hover:text-wine">
                ← Back to Storefront
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
