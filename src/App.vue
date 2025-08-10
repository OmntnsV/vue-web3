<script setup lang="ts">
import { useWeb3Store } from './stores/web3';
import { ref } from 'vue';

const web3 = useWeb3Store();
const to = ref('');
const amount = ref('');
const darkMode = ref(false);

function sendTx() {
  web3.sendTransaction(to.value, amount.value);
}
</script>

<template>
  <div class="wallet-dashboard" :class="{ dark: darkMode }">
    <div class="header">
      <h1>Ethereum Wallet Dashboard</h1>
      <button class="toggle-btn" @click="darkMode = !darkMode">
        {{ darkMode ? 'Dark Mode' : 'Light Mode' }}
      </button>
    </div>

    <div v-if="!web3.account" class="connect-section">
      <button class="primary-btn" @click="web3.connectWallet">
        Connect MetaMask
      </button>
    </div>

    <div v-else class="wallet-info">
      <p class="wallet-address"><b>Address:</b> {{ web3.account }}</p>
      <p class="wallet-balance"><b>Balance:</b> {{ web3.balance }} ETH</p>

      <hr />

      <h2>Send ETH</h2>
      <div class="form-group">
        <label>Recipient Address</label>
        <input v-model="to" placeholder="0x..." />
      </div>
      <div class="form-group">
        <label>Amount (ETH)</label>
        <input v-model="amount" placeholder="0.1" />
      </div>
      <button class="primary-btn" @click="sendTx">Send</button>
    </div>
  </div>
</template>

<style lang="scss">
@use "sass:color";

$primary-color: #4e44ce;
$primary-hover: color.adjust($primary-color, $lightness: -10%);
$light-bg: #f4f5f7;
$light-card: #fff;
$light-text: #222;

$dark-bg: #1e1e2f;
$dark-card: #2c2c40;
$dark-text: #e0e0e0;

$border-radius: 10px;

body {
  margin: 0;
}

.wallet-dashboard {
  margin: auto;
  padding: 20px;
  font-family: 'Inter', sans-serif;
  background: $light-bg;
  min-height: calc(100vh - 40px);
  transition: background 0.3s, color 0.3s;

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;

    h1 {
      color: $primary-color;
      margin: 0;
    }

    .toggle-btn {
      background: none;
      border: 1px solid $light-text;
      padding: 0.4rem 0.8rem;
      border-radius: $border-radius;
      cursor: pointer;
      font-size: 0.9rem;
      transition: all 0.3s ease;

      &:hover {
        background: $primary-color;
        border-color: $primary-color;
        color: white;
      }
    }
  }

  &.dark {
    background: $dark-bg;
    color: $dark-text;

    .wallet-info {
      background: $dark-card;
      color: $dark-text;
    }

    .toggle-btn {
      color: $dark-text;
      border-color: $dark-text;
    }

    input {
      background: color.adjust($dark-card, $lightness: 5%);
      color: $dark-text;
      border: 1px solid color.adjust($dark-card, $lightness: 15%);
    }
  }

  .connect-section {
    display: flex;
    justify-content: center;
    margin-top: 2rem;
  }

  .wallet-info {
    background: $light-card;
    padding: 1.5rem;
    border-radius: $border-radius;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);

    .wallet-address,
    .wallet-balance {
      font-size: 0.9rem;
      word-break: break-all;
      margin-bottom: 0.5rem;
    }

    h2 {
      margin-top: 1rem;
      margin-bottom: 0.5rem;
      font-size: 1.2rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      margin-bottom: 1rem;

      label {
        font-size: 0.85rem;
        margin-bottom: 0.25rem;
        color: inherit;
      }

      input {
        padding: 0.5rem 0.75rem;
        border: 1px solid #ccc;
        border-radius: $border-radius;
        font-size: 0.9rem;
        transition: border-color 0.2s, box-shadow 0.2s;

        &:focus {
          outline: none;
          border-color: $primary-color;
          box-shadow: 0 0 5px rgba($primary-color, 0.3);
        }
      }
    }
  }

  .primary-btn {
    background: $primary-color;
    color: white;
    border: none;
    padding: 0.6rem 1.2rem;
    border-radius: $border-radius;
    font-size: 1rem;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: $primary-hover;
    }

    &:disabled {
      background: #999;
      cursor: not-allowed;
    }
  }
}
</style>
