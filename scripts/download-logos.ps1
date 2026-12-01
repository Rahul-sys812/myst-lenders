$logos = @{
  # Major Indian Banks - direct favicon/logo URLs
  "hdfc"        = "https://www.hdfcbank.com/content/api/contentstream-id/723fb80a-2dde-42a3-9793-7ae1be57c87f/01f6d6c1-7c6f-4ac8-8706-93f5a4c9b6be"
  "icici"       = "https://www.icicibank.com/content/dam/icicibank/india/assets/images/header/logo.png"
  "bajaj"       = "https://www.bajajfinserv.in/images/bajaj-finserv-new-logo.svg"
  "kotak"       = "https://www.kotak.com/content/dam/Kotak/kotak-bank-logo.png"
  "axis"        = "https://www.axisbank.com/assets/images/logo.png"
  "idfc"        = "https://www.idfcfirstbank.com/content/dam/idfcfirstbank/logo.png"
  "sbi"         = "https://www.sbi.co.in/documents/16012/11298498/SBI-logo.png"
  "navi"        = "https://navi.com/images/navi-logo.png"
  "kreditbee"   = "https://kreditbee.in/images/kreditbee-logo.png"
  "moneyview"   = "https://moneyview.in/images/logo.png"
  "fibe"        = "https://www.fibe.in/images/fibe-logo.png"
}

$faviconUrls = @{
  "hdfc"        = "https://www.hdfcbank.com/favicon.ico"
  "icici"       = "https://www.icicibank.com/favicon.ico"
  "bajaj"       = "https://www.bajajfinserv.in/favicon.ico"
  "kotak"       = "https://www.kotak.com/favicon.ico"
  "axis"        = "https://www.axisbank.com/favicon.ico"
  "tata"        = "https://www.tatacapital.com/favicon.ico"
  "idfc"        = "https://www.idfcfirstbank.com/favicon.ico"
  "indusind"    = "https://www.indusind.com/favicon.ico"
  "sbi"         = "https://sbi.co.in/favicon.ico"
  "bob"         = "https://www.bankofbaroda.in/favicon.ico"
  "pnb"         = "https://www.pnbindia.in/favicon.ico"
  "aditya"      = "https://www.adityabirlacapital.com/favicon.ico"
  "muthoot"     = "https://www.muthootfinance.com/favicon.ico"
  "piramal"     = "https://www.piramalfinance.com/favicon.ico"
  "hero"        = "https://www.herofincorp.com/favicon.ico"
  "lt"          = "https://www.ltfs.com/favicon.ico"
  "iifl"        = "https://www.iifl.com/favicon.ico"
  "poonawalla"  = "https://poonawallafincorp.com/favicon.ico"
  "navi"        = "https://navi.com/favicon.ico"
  "moneyview"   = "https://moneyview.in/favicon.ico"
  "kreditbee"   = "https://kreditbee.in/favicon.ico"
  "cashe"       = "https://www.cashe.co.in/favicon.ico"
  "paysense"    = "https://www.gopaysense.com/favicon.ico"
  "fibe"        = "https://www.fibe.in/favicon.ico"
  "chola"       = "https://www.cholamandalam.com/favicon.ico"
  "godrej"      = "https://www.godrejcapital.com/favicon.ico"
  "incred"      = "https://www.incred.com/favicon.ico"
  "dmi"         = "https://www.dmifinance.in/favicon.ico"
  "finnable"    = "https://www.finnable.com/favicon.ico"
  "federal"     = "https://www.federalbank.co.in/favicon.ico"
  "yesbank"     = "https://www.yesbank.in/favicon.ico"
  "rbl"         = "https://www.rblbank.com/favicon.ico"
  "bandhan"     = "https://bandhanbank.com/favicon.ico"
  "sib"         = "https://www.southindianbank.com/favicon.ico"
  "smfg"        = "https://www.smfgindiacredit.com/favicon.ico"
  "mahindra"    = "https://www.mahindrafinance.com/favicon.ico"
  "homecredit"  = "https://www.homecredit.co.in/favicon.ico"
  "tataneu"     = "https://www.tataneu.com/favicon.ico"
  # Partner lenders
  "kamakshi"       = "https://www.kamakshimoney.com/favicon.ico"
  "ramfincorp"     = "https://loans.ramfincorp.com/favicon.ico"
  "paapapay"       = "https://www.paapapay.in/favicon.ico"
  "instantrupeenow"= "https://apply.instantrupeenow.com/favicon.ico"
  "paisaboxx"      = "https://www.paisaboxx.com/favicon.ico"
  "rupeedhan"      = "https://rupeedhan.com/favicon.ico"
  "dhancash"       = "https://www.dhancash.com/favicon.ico"
  "rupeeredee"     = "https://www.rupeeredee.com/favicon.ico"
  "tezcredit"      = "https://www.tezcredit.com/favicon.ico"
  "digicredit"     = "https://digicredit.in/favicon.ico"
  "creditmines"    = "https://creditmines.com/favicon.ico"
  "suryaloan"      = "https://suryaloan.com/favicon.ico"
  "salaryontime"   = "https://salaryontime.com/favicon.ico"
  "salaryadda"     = "https://salaryadda.com/favicon.ico"
  "financebabu"    = "https://financebabu.com/favicon.ico"
  "loanone"        = "https://www.loanone.in/favicon.ico"
  "loanison"       = "https://loanison.com/favicon.ico"
  "cashmysalary"   = "https://cashmysalary.com/favicon.ico"
  "abhimoney"      = "https://abhimoney.in/favicon.ico"
  "justrupee"      = "https://justrupee.com/favicon.ico"
  "mymoneybazaar"  = "https://mymoneybazaar.com/favicon.ico"
  "nexiloans"      = "https://www.nexiloans.com/favicon.ico"
}

$destDir = "public\logos"

foreach ($name in $faviconUrls.Keys) {
  $url  = $faviconUrls[$name]
  $dest = "$destDir\$name.ico"
  try {
    Invoke-WebRequest -Uri $url -OutFile $dest -UseBasicParsing -TimeoutSec 12 -ErrorAction Stop
    $size = (Get-Item $dest).Length
    if ($size -lt 100) {
      Remove-Item $dest -Force
      Write-Host "SKIP (too small): $name"
    } else {
      Write-Host "OK  $name ($size bytes) <- $url"
    }
  } catch {
    Write-Host "FAIL $name"
  }
}
Write-Host "--- Done ---"
