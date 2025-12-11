import "./App.css";
import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, ABI } from "./contract";
import { ipfsToHttp } from "./utils/ipfs";

function App() {
  const [nfts, setNfts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadNFTs();
  }, []);

  async function loadNFTs() {
    if (!window.ethereum) return alert("Install MetaMask");

    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);

    const total = Number(await contract.nextTokenId());
    const items = [];

    for (let tokenId = 0; tokenId < total; tokenId++) {
      const uri = await contract.tokenURI(tokenId);
      const httpUri = ipfsToHttp(uri);

      const metadata = await fetch(httpUri).then((r) => r.json());
      const img = ipfsToHttp(metadata.image);

      items.push({
        tokenId,
        name: metadata.name,
        description: metadata.description,
        program: metadata.attributes?.find((a) => a.trait_type === "Program")
          ?.value,
        grade: metadata.attributes?.find((a) => a.trait_type === "Grade")
          ?.value,
        year: metadata.attributes?.find((a) => a.trait_type === "Year")?.value,
        image: img,
      });
    }

    setNfts(items);
  }

  const filtered = nfts.filter((nft) =>
    nft.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1>NFT Certificates Gallery</h1>

      <div className="search-box">
        <input
          className="search-input"
          placeholder="Search by student name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="gallery-grid">
        {filtered.map((nft) => (
          <div key={nft.tokenId} className="nft-card">
            <img src={nft.image} alt={nft.name} />

            <div className="nft-title">{nft.name}</div>

            <div className="nft-desc">{nft.description}</div>

            <div className="nft-info">Program: {nft.program}</div>
            <div className="nft-info">Grade: {nft.grade}</div>
            <div className="nft-info">Year: {nft.year}</div>

            <div className="nft-info">{nft.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
