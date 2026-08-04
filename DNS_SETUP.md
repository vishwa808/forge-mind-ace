# DNS Configuration for asquareinnovations.in

## Quick Setup Checklist

### 1. A Record (Required)
| Type | Host | Value | TTL |
|------|------|-------|-----|
| A | @ | YOUR_SERVER_IP | 3600 |

### 2. CNAME Record (Required for www)
| Type | Host | Value | TTL |
|------|------|-------|-----|
| CNAME | www | asquareinnovations.in | 3600 |

### 3. Optional: CAA Record (SSL)
| Type | Host | Value | TTL |
|------|------|-------|-----|
| CAA | @ | 0 issue "letsencrypt.org" | 3600 |

---

## Step-by-Step Instructions

### For Common Registrars:

#### **GoDaddy**
1. Login → My Products → DNS Management
2. Add/Edit A record: `@` → `YOUR_SERVER_IP`
3. Add/Edit CNAME: `www` → `asquareinnovations.in`
4. Save → Wait 5-60 min for propagation

#### **Namecheap**
1. Domain List → Manage → Advanced DNS
2. Add New Record → A Record: `@` → `YOUR_SERVER_IP`
3. Add New Record → CNAME: `www` → `asquareinnovations.in`
4. Save All Changes

#### **Cloudflare** (Recommended - includes free CDN/SSL)
1. Add Site → Scan DNS → Import existing
2. DNS → Add Record: A → `@` → `YOUR_SERVER_IP` (Proxy ON)
3. Add Record: CNAME → `www` → `asquareinnovations.in` (Proxy ON)
4. SSL/TLS → Full (Strict) → Always Use HTTPS ON

#### **AWS Route 53**
1. Hosted Zones → Create Record
2. A Record: Name empty → Value: `YOUR_SERVER_IP`
3. CNAME Record: Name `www` → Value: `asquareinnovations.in`

---

## Post-Configuration Verification

```bash
# Check A record
dig asquareinnovations.in A

# Check www CNAME
dig www.asquareinnovations.in CNAME

# Verify SSL
curl -I https://asquareinnovations.in
```

## Supabase Dashboard Updates (If Using Supabase Auth)

1. Go to **Authentication → URL Configuration**
2. Update **Site URL**: `https://asquareinnovations.in`
3. Add **Redirect URLs**:
   - `https://asquareinnovations.in/**`
   - `https://www.asquareinnovations.in/**`
4. Save

---

## Need Your Server IP?

If hosting on:
- **Vercel**: `76.76.21.21` (or check Project Settings → Domains)
- **Netlify**: `75.2.60.5` (or check Site Settings → Domain Management)
- **AWS Amplify**: Check Domain Management → DNS Records
- **Custom VPS**: Your droplet/instance public IP

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Site not loading | Wait 24-48h for full DNS propagation |
| SSL errors | Ensure CAA record allows Let's Encrypt; check Cloudflare SSL mode |
| www not working | Verify CNAME points to root domain, not IP |
| Supabase auth fails | Update redirect URLs in Supabase dashboard |

---

**Next Steps After DNS:**
1. Deploy your app to hosting platform
2. Add custom domain in hosting dashboard
3. Enable HTTPS/SSL
4. Test all pages and auth flows