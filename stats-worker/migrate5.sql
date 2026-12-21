-- marca com a «servidor» les visites ja desades que venen de centres de dades (com fa ara worker.js)
UPDATE hits SET skip = 'servidor' WHERE skip IS NULL AND net IS NOT NULL AND (
  lower(net) LIKE '%hosting%' OR lower(net) LIKE '%server%' OR lower(net) LIKE '%datacent%' OR lower(net) LIKE '%data center%'
  OR lower(net) LIKE '%amazon%' OR lower(net) LIKE '%google cloud%' OR lower(net) LIKE '%microsoft%' OR lower(net) LIKE '%azure%'
  OR lower(net) LIKE '%digitalocean%' OR lower(net) LIKE '%ovh%' OR lower(net) LIKE '%hetzner%' OR lower(net) LIKE '%linode%'
  OR lower(net) LIKE '%vultr%' OR lower(net) LIKE '%choopa%' OR lower(net) LIKE '%contabo%' OR lower(net) LIKE '%leaseweb%'
  OR lower(net) LIKE '%scaleway%' OR lower(net) LIKE '%oracle%' OR lower(net) LIKE '%alibaba%' OR lower(net) LIKE '%tencent%'
  OR lower(net) LIKE '%m247%' OR lower(net) LIKE '%datacamp%' OR lower(net) LIKE '%hostinger%' OR lower(net) LIKE '%ionos%'
);
