export function ipfsToHttp(url) {
  if (!url) return "";
  return url.replace("ipfs://", "https://olive-urgent-quelea-466.mypinata.cloud/ipfs/");
}
