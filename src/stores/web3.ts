import { defineStore } from 'pinia';
import { ethers } from 'ethers';

export interface Web3State {
  account: string | null;
  balance: string | null;
  provider: ethers.BrowserProvider | null;
  signer: ethers.Signer | null;
}

export const useWeb3Store = defineStore('web3', {
  state: (): Web3State => ({
    account: null,
    balance: null,
    provider: null,
    signer: null
  }),

  actions: {
    async connectWallet(): Promise<void> {
      if (!window.ethereum) {
        alert("MetaMask is not installed!");
        return;
      }

      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        await provider.send("eth_requestAccounts", []);
        const signer = await provider.getSigner();
        const account = await signer.getAddress();
        const balance = ethers.formatEther(await provider.getBalance(account));

        this.account = account;
        this.balance = balance;
        this.provider = provider;
        this.signer = signer;
      } catch (err) {
        console.error("Wallet connection failed:", err);
      }
    },

    async sendTransaction(to: string, amount: string): Promise<void> {
      if (!this.signer) {
        alert("Connect wallet first");
        return;
      }

      try {
        const tx = await this.signer.sendTransaction({
          to,
          value: ethers.parseEther(amount)
        });
        await tx.wait();
        alert(`Transaction successful! Hash: ${tx.hash}`);

        if (this.provider && this.account) {
          this.balance = ethers.formatEther(await this.provider.getBalance(this.account));
        }
      } catch (err) {
        console.error("Transaction failed:", err);
      }
    }
  }
});
