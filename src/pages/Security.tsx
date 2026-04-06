import {
  ShieldCheck,
  Lock,
  Activity,
  Server,
  FileKey,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

const Security = () => {
  return (
    <div className="container py-12 md:py-20 animate-fade-in">
      <div className="max-w-3xl mb-12">
        <h1 className="terminal-prompt text-3xl md:text-4xl font-display font-bold mb-4 text-foreground">
          cat ./security_policy.md
        </h1>
        <p className="text-base text-muted-foreground border-l-2 border-primary/50 pl-4 mt-6 leading-relaxed font-mono text-sm">
          Security is not an afterthought; it is a foundational architectural requirement. This
          document outlines the standard operating procedures, maintenance flows, and cryptographic
          standards applied across all production systems.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2 text-primary border-b border-border/50 pb-2">
              <Lock className="h-5 w-5" />
              01. Data Protection & Encryption
            </h2>
            <Card className="glass-card rounded-sm border-border/50 bg-muted/5">
              <CardContent className="p-6 space-y-4 text-sm text-muted-foreground">
                <p>
                  All sensitive data is encrypted at rest using{' '}
                  <strong className="text-foreground">AES-256-GCM</strong>. Database credentials and
                  API keys are strictly injected via secure environment variables managed by robust
                  secret managers (e.g., AWS Secrets Manager, Doppler).
                </p>
                <div className="bg-background/80 p-4 border border-border/50 rounded-sm font-mono text-xs">
                  <div className="flex items-center gap-2 mb-2 text-primary">
                    <CheckCircle2 className="h-3 w-3" /> [OK] TLS 1.3 enforced for all transit.
                  </div>
                  <div className="flex items-center gap-2 mb-2 text-primary">
                    <CheckCircle2 className="h-3 w-3" /> [OK] HSTS headers preloaded.
                  </div>
                  <div className="flex items-center gap-2 text-primary">
                    <CheckCircle2 className="h-3 w-3" /> [OK] Bcrypt/Argon2id for password hashing.
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2 text-primary border-b border-border/50 pb-2">
              <FileKey className="h-5 w-5" />
              02. Authentication Flows
            </h2>
            <Card className="glass-card rounded-sm border-border/50 bg-muted/5">
              <CardContent className="p-6 space-y-4 text-sm text-muted-foreground">
                <p>
                  Identity management is handled through secure, stateless{' '}
                  <strong className="text-foreground">JWTs</strong> or stateful session cookies
                  depending on the threat model. OAuth2 and OIDC are the preferred protocols for
                  federated identity.
                </p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>
                    Tokens are stored in{' '}
                    <code className="text-primary bg-primary/10 px-1 py-0.5 rounded">HttpOnly</code>
                    , <code className="text-primary bg-primary/10 px-1 py-0.5 rounded">Secure</code>
                    ,{' '}
                    <code className="text-primary bg-primary/10 px-1 py-0.5 rounded">
                      SameSite=Strict
                    </code>{' '}
                    cookies.
                  </li>
                  <li>Refresh token rotation is mandatory to mitigate token theft.</li>
                  <li>
                    Strict Role-Based Access Control (RBAC) implemented at the API Gateway level.
                  </li>
                </ul>
              </CardContent>
            </Card>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2 text-primary border-b border-border/50 pb-2">
              <Server className="h-5 w-5" />
              03. CI/CD & Maintenance Standards
            </h2>
            <Card className="glass-card rounded-sm border-border/50 bg-muted/5">
              <CardContent className="p-6 space-y-4 text-sm text-muted-foreground">
                <p>
                  Deployments are fully automated via GitHub Actions or GitLab CI. No manual SSH
                  interventions are permitted in production environments. Infrastructure as Code
                  (Terraform) is used exclusively.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="border border-border/50 p-3 rounded-sm">
                    <h4 className="font-semibold text-foreground mb-1 text-xs">Automated Audits</h4>
                    <p className="text-xs">
                      Dependabot and Snyk run daily to identify CVEs in dependencies.
                    </p>
                  </div>
                  <div className="border border-border/50 p-3 rounded-sm">
                    <h4 className="font-semibold text-foreground mb-1 text-xs">Code Quality</h4>
                    <p className="text-xs">
                      SonarQube enforces a strict 80%+ test coverage gate before merging to main.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>

        <div className="space-y-6">
          <Card className="glass-card rounded-sm border-primary/20 bg-primary/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2 text-primary">
                <Activity className="h-4 w-4" />
                Backend Infrastructure
              </CardTitle>
              <CardDescription className="text-xs">Supported Datastores</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p className="mb-4">
                This portfolio structure is optimized to integrate seamlessly with modern
                PostgreSQL-based providers.
              </p>
              <div className="space-y-2 font-mono text-xs">
                <div className="flex items-center justify-between p-2 bg-background border border-border/50 rounded-sm">
                  <span>Supabase</span>
                  <span className="text-green-500">SUPPORTED</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-background border border-border/50 rounded-sm">
                  <span>Skip Cloud</span>
                  <span className="text-green-500">SUPPORTED</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-background border border-red-500/20 rounded-sm opacity-50">
                  <span>Firestore</span>
                  <span className="text-red-500">DEPRECATED</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card rounded-sm border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-yellow-500" />
                Vulnerability Disclosure
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground space-y-3">
              <p>
                If you believe you have found a security vulnerability in any of my open-source
                projects, please do not report it via public issues.
              </p>
              <Separator className="bg-border/50" />
              <p>
                Send an encrypted email to my security contact. Allow 48 hours for an initial
                response.
              </p>
              <div className="bg-background p-2 border border-border/50 rounded-sm font-mono mt-2 overflow-x-auto">
                PGP: 0x4B2C...F9A1
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Security
