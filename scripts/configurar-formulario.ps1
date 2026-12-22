# Liga o formulário "Para mercados" à API de produção: sorteia uma chave e grava a mesma nos dois lados
# (SITE_CONTACT_KEY no Worker do site e Site__Key na API do Fly). A chave não aparece na tela nem fica em arquivo.
# Rodar de novo troca a chave. A API reinicia ao receber a chave.
#   pnpm exec wrangler login        (uma vez)
#   pwsh -ExecutionPolicy Bypass -File scripts\configurar-formulario.ps1
param([string]$App = 'pexinxei-core')
$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
Push-Location (Split-Path $PSScriptRoot)
try {
    flyctl status -a $App *> $null
    if ($LASTEXITCODE -ne 0) { throw "Sem acesso ao app $App no Fly. Rode: flyctl auth login" }
    pnpm exec wrangler secret list *> $null
    if ($LASTEXITCODE -ne 0) { throw 'Sem acesso ao site na Cloudflare. Rode: pnpm exec wrangler login' }

    $bytes = [byte[]]::new(32)
    [Security.Cryptography.RandomNumberGenerator]::Fill($bytes)
    $key = [Convert]::ToHexString($bytes).ToLowerInvariant()

    Write-Host 'Gravando no site (Cloudflare)...'
    $key | pnpm exec wrangler secret put SITE_CONTACT_KEY
    if ($LASTEXITCODE -ne 0) { throw 'A Cloudflare recusou a chave. Nada foi gravado no Fly.' }

    Write-Host "Gravando na API ($App)..."
    "Site__Key=$key" | flyctl secrets import -a $App
    if ($LASTEXITCODE -ne 0) { throw 'O Fly recusou a chave. O formulário só funciona com a mesma chave nos dois lados: rode este script de novo.' }

    Write-Host 'Pronto: site e API estão com a mesma chave.'
}
finally {
    $key = $null
    Pop-Location
}
