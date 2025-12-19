import { Box, useMatchBreakpoints } from "@pancakeswap/uikit";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChartColumn, CircleHelp, Facebook, Globe, Send, Twitter, X, Youtube } from "lucide-react";


interface Crypto {
  symbol: string;
  lastPrice: string;
  priceChangePercent: string;
  quoteVolume: string;
  image: String;
}

interface Coin {
  symbol: string;
  lastPrice: string;
  priceChangePercent: string;
  quoteVolume: string;
}

const menuData = [
  {
    title: "Menu",
    icon: <ChartColumn className="w-5 h-5 text-blue-500 dark:text-blue-400" />,
    links: [
      { name: "Swap", url: "/swap", external: true },
      { name: "Pools", url: "/liquidity", external: true },
      { name: "Wallet", url: "https://danwallet.io/" },
      { name: "Dan Token", url: "https://dannycoin.io/" },
      { name: "Dan USD", url: "https://pancakeswap.finance/swap?chain=bsc&inputCurrency=0x046b82988a7113FCAd568B7102c7b823f4411385&outputCurrency=0xd4B0C27b427Cb9D0dEe42C9ee226E3279A774c9c" },
      { name: "Exchange", url: "http://dancex.io/" },
    ],
  },
  {
    title: "Platform",
    icon: <CircleHelp className="w-5 h-5 text-purple-500 dark:text-purple-400" />,
    links: [
      { name: "NFT V1", url: "https://dannft.com/" },
      { name: "NFT V2", url: "https://dannft.com/v2/" },
      { name: "Lottery", url: "https://www.danlottery.com/" },
      { name: "Shopping", url: "https://danshop.io/" },
      { name: "Binary", url: "https://danbnr.com/" },
      { name: "Game", url: "https://www.danlottery.com/games" },
    ],
  },
  {
    title: "Company",
    icon: <Globe className="w-5 h-5 text-green-500 dark:text-green-400" />,
    links: [
      { name: "Document", url: "https://bitsmile.gitbook.io/dannycoin/" },
      { name: "Create Token", url: "https://tokenfaster.com/?ref=0x3435d20738487C21F24063A4851ff2c6Ba20218b" },
      { name: "Coinmarketcap", url: "https://coinmarketcap.com/currencies/dannycoin/" },
      { name: "Coingecko", url: "https://www.coingecko.com/en/coins/dannycoin" },
      { name: "Dextools", url: "https://www.dextools.io/app/en/bnb/pair-explorer/0x43c92688ab7b5633fd165010feff4e3852162a5f" },
      { name: "Privacy Policy", url: "https://bitsmile.gitbook.io/dannycoin/agreement-section/privacy-policy" },
      { name: "Terms of Service", url: "https://bitsmile.gitbook.io/dannycoin/agreement-section/terms-and-conditions" },
    ],
  },
];

const socialLinks = [
  { icon: <Twitter className="w-6 h-6" />, url: "https://x.com/dannydev499" },
  { icon: <Facebook className="w-6 h-6" />, url: "https://facebook.com/tokendanny" },
  { icon: <Send className="w-6 h-6" />, url: "https://t.me/dannytoken" }, // duplicate telegram as given
  { icon: <Youtube className="w-6 h-6" />, url: "https://youtube.com/@DannyCoin-t7b" },
];

const Home: React.FC = () => {
  const { isMobile } = useMatchBreakpoints();
  const [cryptos, setCryptos] = useState<Crypto[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("https://api.binance.com/api/v3/ticker/24hr");
        const data = await res.json();

        // USDT pairs only
        const usdtPairs = data.filter((item: any) =>
          item.symbol.endsWith("USDT")
        );

        // Coins you want
        const selectedCoins = ["BTC", "SOL", "BNB", "XRP", "TRX"];
        const images = {
          BTC: "https://s2.coinmarketcap.com/static/img/coins/64x64/1.png",
          SOL: "https://s2.coinmarketcap.com/static/img/coins/64x64/5426.png",
          BNB: "https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png",
          XRP: "https://s2.coinmarketcap.com/static/img/coins/64x64/52.png",
          TRX: "https://s2.coinmarketcap.com/static/img/coins/64x64/1958.png",
        };

        // Filter only selected ones
        const filtered = usdtPairs.filter((item: any) =>
          selectedCoins.includes(item.symbol.replace("USDT", ""))
        );

        // Optional: keep in same order as your array
        const ordered = selectedCoins
          .map((symbol) => {
            const coin = filtered.find(
              (item: any) => item.symbol === symbol + "USDT"
            );
            if (coin) {
              return {
                ...coin,
                image: images[symbol], // attach image
              };
            }
            return null;
          })
          .filter(Boolean);

        setCryptos(ordered);
      } catch (err) {
        console.error("Error fetching Binance data", err);
      }
    }

    fetchData();
  }, []);

  return (
    <Box
      marginTop={0}
      style={{
        width: isMobile ? "100vw" : "calc(100vw - 8px)",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      <div className="w-full bg-background text-foreground overflow-hidden">
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pb-[60px]">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-br from-[#00FF88]/20 via-[#00E676]/20 to-[#00A896]/20 dark:from-[#00FF88]/30 dark:via-[#00E676]/30 dark:to-[#00A896]/30"></div>
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-[#00FF88]/30 to-[#00E676]/30 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-[#00E676]/30 to-[#00A896]/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-[#00A896]/20 to-[#008080]/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
            </div>
          </div>
          <div className="container mx-auto px-4 md:px-6 relative z-10 pt-20">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
              <div className="lg:w-3/5 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E8F8F5] to-[#D4F1E8] dark:from-[#00E676]/20 dark:to-[#00A896]/20 border border-[#00E676]/30 dark:border-[#00E676]/30 rounded-full px-4 py-2 text-sm font-medium text-[#00C853] dark:text-[#00E676] mb-6 md:mb-8">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    className="lucide lucide-sparkles w-4 h-4"
                  >
                    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path>
                    <path d="M20 3v4"></path>
                    <path d="M22 5h-4"></path>
                    <path d="M4 17v2"></path>
                    <path d="M5 18H3"></path>
                  </svg>
                  #1 Crypto Trading Platform
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight">
                  <div className="mb-3">Welcome to DeFi</div>
                  <span className="bg-gradient-to-r from-[#00FF88] via-[#00E676] to-[#00A896] bg-clip-text text-transparent">
                    Luminex Defi Finance
                  </span>
                </h1>
                <p className="text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 max-w-2xl leading-relaxed mx-auto lg:mx-0 text-zinc-300">
                  Trade any tokens at the best rates with our DEX aggregator.
                  Support all tokens with highest security system!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8 md:mb-12">
                  <Link href="/swap">
                    <button
                      type="button"
                      className="group relative inline-flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-[#00FF88] to-[#00E676] hover:from-[#00E676] hover:to-[#00C853] rounded-xl md:rounded-2xl font-semibold transition-all duration-300 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 w-fit mx-auto sm:mx-0"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        Trade Now
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          className="lucide lucide-arrow-right w-5 h-5 group-hover:translate-x-1 transition-transform"
                        >
                          <path d="M5 12h14"></path>
                          <path d="m12 5 7 7-7 7"></path>
                        </svg>
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-[#00E676] to-[#00C853] rounded-xl md:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </button>
                  </Link>
                </div>
                <div className="flex flex-wrap justify-center lg:justify-start gap-4 md:gap-6">
                  <div className="flex items-center gap-2 text-sm">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      className="lucide lucide-circle-check-big w-4 h-4 text-green-500"
                    >
                      <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                      <path d="m9 11 3 3L22 4"></path>
                    </svg>
                    <span className="text-zinc-300">Secure Trading</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      className="lucide lucide-circle-check-big w-4 h-4 text-green-500"
                    >
                      <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                      <path d="m9 11 3 3L22 4"></path>
                    </svg>
                    <span className="text-zinc-300">Real-time Data</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      className="lucide lucide-circle-check-big w-4 h-4 text-green-500"
                    >
                      <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                      <path d="m9 11 3 3L22 4"></path>
                    </svg>
                    <span className="text-zinc-300">24/7 Support</span>
                  </div>
                </div>
              </div>
              <div className="lg:w-2/5 w-full">
                <div className="relative backdrop-blur-xl rounded-2xl p-4 md:p-6 lg:p-8 shadow-2xl border bg-zinc-900/50 border-zinc-700">
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-[#00FF88]/20 to-[#00E676]/20 rounded-full blur-xl"></div>
                  <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-[#00E676]/20 to-[#00A896]/20 rounded-full blur-xl"></div>
                  <div className="relative z-10">
                    <div className="space-y-3 md:space-y-1">
                      {/* Header */}
                      <div className="grid grid-cols-3 gap-2 md:gap-4 text-xs md:text-sm font-medium text-gray-400 px-2">
                        <div>Asset</div>
                        <div className="text-center flex gap-2">
                          <span>Price</span>/<span>Vol</span>
                        </div>
                        <div className="text-right">24h</div>
                      </div>

                      {/* Dynamic List */}
                      <div className="space-y-1">
                        {cryptos.map((coin) => {
                          const isNegative =
                            parseFloat(coin.priceChangePercent) < 0;

                          return (
                            <div
                              key={coin.symbol}
                              className="grid grid-cols-3 gap-2 md:gap-4 p-3 md:p-4 rounded-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer group bg-zinc-800/30 hover:bg-zinc-700/50 border border-zinc-700 hover:border-zinc-600/50"
                            >
                              {/* Asset */}
                              <div className="col-span-1 flex items-center gap-2 md:gap-3">
                                <div className="w-8 h-8 md:w-12 md:h-12 rounded-full flex items-center justify-center overflow-hidden border-2 bg-zinc-800 border-zinc-700">
                                  <img
                                    alt={coin.symbol.replace("USDT", "")}
                                    src={coin.image}
                                    className="w-6 h-6 md:w-8 md:h-8 object-cover rounded-full"
                                  />
                                </div>
                                <div>
                                  <div className="font-semibold text-xs md:text-sm group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {coin.symbol.replace("USDT", "")}
                                  </div>
                                  <div className="text-[10px] md:text-xs text-zinc-400">
                                    {coin.symbol}
                                  </div>
                                </div>
                              </div>

                              {/* Price + Volume */}
                              <div className="col-span-1 flex flex-col items-center justify-center gap-1">
                                <div className="font-mono font-semibold text-xs md:text-sm">
                                  ${parseFloat(coin.lastPrice).toFixed(2)}
                                </div>
                                <div className="font-medium text-[10px] md:text-xs text-gray-400">
                                  {Number(coin.quoteVolume).toLocaleString(
                                    undefined,
                                    {
                                      maximumFractionDigits: 0,
                                    }
                                  )}
                                </div>
                              </div>

                              {/* 24h Change */}
                              <div className="col-span-1 flex items-center justify-end">
                                <div
                                  className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs md:text-sm font-semibold ${isNegative
                                    ? "text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400"
                                    : "text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400"
                                    }`}
                                >
                                  {coin.priceChangePercent}%
                                  {isNegative ? (
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      className="h-3 w-3"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                    >
                                      <path d="m7 7 10 10M17 7v10H7" />
                                    </svg>
                                  ) : (
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      className="h-3 w-3"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                    >
                                      <path d="m7 17 10-10M7 7h10v10" />
                                    </svg>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* <section className="py-4 border-y backdrop-blur-sm bg-zinc-900/50 border-zinc-700 overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            {coins.map((coin) => {
              const isNegative = parseFloat(coin.priceChangePercent) < 0;
              return (
                <div
                  key={coin.symbol}
                  className="inline-flex items-center mx-6 text-gray-300"
                >
                  <div className="font-medium">{coin.symbol}</div>
                  <div className="mx-2 font-mono">
                    ${parseFloat(coin.lastPrice).toFixed(2)}
                  </div>
                  <div
                    className={`flex items-center ${isNegative ? "text-red-500" : "text-green-500"
                      }`}
                  >
                    <span>
                      {parseFloat(coin.priceChangePercent).toFixed(2)}%
                    </span>
                    {isNegative ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-3 w-3 ml-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M17 17L7 7M7 17h10V7" />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-3 w-3 ml-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M7 17l10-10M7 7h10v10" />
                      </svg>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section> */}
        <section className="mt-5 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-transparent via-blue-950/10"></div>
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="flex justify-center mb-10">
              <iframe width="800" height="120" frameBorder="0" scrolling="no" src="https://coinbrain.com/embed/converter/bnb-0x046b82988a7113fcad568b7102c7b823f4411385/usd?theme=custom&accent=e87c17&background=000102&padding=16&layout=horizontal"></iframe>
            </div>
            <div className="text-center mb-12 md:mb-16">

              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-950/50 dark:to-purple-950/50 border border-blue-200 dark:border-blue-800/50 rounded-full px-4 py-2 text-sm font-medium text-blue-700 dark:text-blue-300 mb-6 md:mb-8">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-award w-4 h-4"
                >
                  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path>
                  <circle cx="12" cy="8" r="6"></circle>
                </svg>
                Why Choose Us
              </div>
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">
                Built for
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  {" "}
                  Professional Traders
                </span>
              </div>
              <div className="dark:text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-zinc-300">
                experience the most unmatched security
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              <div className="professional-card group relative overflow-hidden backdrop-blur-sm rounded-2xl p-8 border transition-all duration-500 hover:scale-105 cursor-pointer bg-gradient-to-br from-yellow-50 to-orange-50 from-yellow-950/20 to-orange-950/20 border-zinc-700">
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br opacity-20 rounded-full blur-xl group-hover:opacity-30 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-r from-yellow-400 to-orange-500">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      className="lucide lucide-zap h-8 w-8 text-white"
                    >
                      <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    Fast Execution
                  </h3>
                  <p className="leading-relaxed text-zinc-300">
                    Execute trades quickly with our reliable matching engine and
                    responsive trading interface.
                  </p>
                </div>
              </div>
              <div className="professional-card group relative overflow-hidden backdrop-blur-sm rounded-2xl p-8 border transition-all duration-500 hover:scale-105 cursor-pointer bg-gradient-to-br from-green-50 to-emerald-50 from-green-950/20 to-emerald-950/20 border-zinc-700">
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br opacity-20 rounded-full blur-xl group-hover:opacity-30 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-r from-green-400 to-emerald-500">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      className="lucide lucide-shield h-8 w-8 text-white"
                    >
                      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    Secure Platform
                  </h3>
                  <p className="leading-relaxed text-zinc-300">
                    Multi-layer security with encryption, secure wallets, and
                    authentication protocols to protect your assets.
                  </p>
                </div>
              </div>
              <div className="professional-card group relative overflow-hidden backdrop-blur-sm rounded-2xl p-8 border transition-all duration-500 hover:scale-105 cursor-pointer bg-gradient-to-br from-blue-50 to-cyan-50 from-blue-950/20 to-cyan-950/20 border-zinc-700">
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br opacity-20 rounded-full blur-xl group-hover:opacity-30 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-r from-blue-400 to-cyan-500">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      className="lucide lucide-chart-column h-8 w-8 text-white"
                    >
                      <path d="M3 3v16a2 2 0 0 0 2 2h16"></path>
                      <path d="M18 17V9"></path>
                      <path d="M13 17V5"></path>
                      <path d="M8 17v-3"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    Real-time Charts
                  </h3>
                  <p className="leading-relaxed text-zinc-300">
                    Professional charting tools with technical indicators and
                    market data for informed trading decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-24 lg:py-32 relative overflow-hidden bg-zinc-900/30">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
              <div className="">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 from-blue-950/50 to-purple-950/50 border border-blue-800/50 rounded-full px-4 py-2 text-sm font-medium text-blue-300 mb-8">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    className="lucide lucide-globe w-4 h-4"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                    <path d="M2 12h20"></path>
                  </svg>
                  Global Platform
                </div>
                <div className="text-4xl md:text-5xl font-bold mb-6">
                  Reliable
                  <span className="bg-gradient-to-r from-[#00FF88] via-[#00E676] to-[#00A896] bg-clip-text text-transparent">
                    {" "}
                    Trading Platform
                  </span>
                </div>
                <div className="dark:text-gray-400 text-xl mb-8 leading-relaxed text-zinc-300">
                  Experience secure cryptocurrency trading with advanced
                  security measures
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  <div className="flex items-center gap-4 p-4 rounded-xl backdrop-blur-sm border bg-zinc-800/30 border-zinc-700">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#00FF88] to-[#00E676] flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        className="lucide lucide-users w-6 h-6 text-white"
                      >
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold">User-Friendly</div>
                      <div className="text-sm text-zinc-400">
                        Easy Interface
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-xl backdrop-blur-sm border bg-zinc-800/30 border-zinc-700">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#00FF88] to-[#00E676] flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        className="lucide lucide-globe w-6 h-6 text-white"
                      >
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                        <path d="M2 12h20"></path>
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold">Global Access</div>
                      <div className="text-sm text-zinc-400">
                        Trade Anywhere
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-xl backdrop-blur-sm border bg-zinc-800/30 border-zinc-700">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#00FF88] to-[#00E676] flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        className="lucide lucide-shield w-6 h-6 text-white"
                      >
                        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold">Secure Trading</div>
                      <div className="text-sm text-zinc-400">
                        Protected Assets
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-xl backdrop-blur-sm border bg-zinc-800/30 border-zinc-700">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#00FF88] to-[#00E676] flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        className="lucide lucide-award w-6 h-6 text-white"
                      >
                        <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path>
                        <circle cx="12" cy="8" r="6"></circle>
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold">Quality Service</div>
                      <div className="text-sm text-zinc-400">24/7 Support</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="relative backdrop-blur-xl rounded-3xl p-8 border shadow-2xl bg-zinc-900/50 border-zinc-700">
                  <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-br from-[#00FF88]/20 to-[#00E676]/20 rounded-full blur-2xl"></div>
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-6">
                      platform_features
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          className="lucide lucide-circle-check-big w-5 h-5 text-green-500 flex-shrink-0"
                        >
                          <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                          <path d="m9 11 3 3L22 4"></path>
                        </svg>
                        <span className="text-zinc-300">
                          Real-time market data and price feeds
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          className="lucide lucide-circle-check-big w-5 h-5 text-green-500 flex-shrink-0"
                        >
                          <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                          <path d="m9 11 3 3L22 4"></path>
                        </svg>
                        <span className="text-zinc-300">
                          Multiple order types for trading flexibility
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          className="lucide lucide-circle-check-big w-5 h-5 text-green-500 flex-shrink-0"
                        >
                          <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                          <path d="m9 11 3 3L22 4"></path>
                        </svg>
                        <span className="text-zinc-300">
                          Responsive web interface for all devices
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          className="lucide lucide-circle-check-big w-5 h-5 text-green-500 flex-shrink-0"
                        >
                          <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                          <path d="m9 11 3 3L22 4"></path>
                        </svg>
                        <span className="text-zinc-300">
                          Customer support and help resources
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          className="lucide lucide-circle-check-big w-5 h-5 text-green-500 flex-shrink-0"
                        >
                          <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                          <path d="m9 11 3 3L22 4"></path>
                        </svg>
                        <span className="text-zinc-300">
                          Secure wallet and account management
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          className="lucide lucide-circle-check-big w-5 h-5 text-green-500 flex-shrink-0"
                        >
                          <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                          <path d="m9 11 3 3L22 4"></path>
                        </svg>
                        <span className="text-zinc-300">
                          Professional charting and analysis tools
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 from-blue-950/50 to-purple-950/50 border border-blue-800/50 rounded-full px-4 py-2 text-sm font-medium text-blue-300 mb-8">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-target w-4 h-4"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <circle cx="12" cy="12" r="6"></circle>
                  <circle cx="12" cy="12" r="2"></circle>
                </svg>
                Get Started
              </div>
              <div className="text-4xl md:text-5xl font-bold mb-6">
                Start Your
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  {" "}
                  Trading Journey
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="group relative backdrop-blur-sm rounded-2xl p-8 border transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl bg-zinc-900/30 border-zinc-700 hover:border-zinc-600/70">
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-[#00FF88]/10 to-[#00E676]/10 rounded-full blur-xl group-hover:from-[#00FF88]/20 group-hover:to-[#00E676]/20 transition-all duration-500"></div>
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center text-white bg-gradient-to-r transition-all duration-300 group-hover:scale-110 from-[#00FF88] to-[#00E676]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        className="lucide lucide-users w-8 h-8"
                      >
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                      </svg>
                    </div>
                    <div className="text-4xl font-bold text-zinc-200 dark:text-zinc-700 transition-all duration-300 group-hover:text-zinc-300 dark:group-hover:text-zinc-600">
                      01
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                    Setup Wallet
                  </h3>
                  <p className="leading-relaxed transition-colors duration-300 text-zinc-300 group-hover:text-zinc-200">
                    Set up your secure wallet with proper  authentication and backup recovery methods.
                  </p>
                </div>
              </div>
              <div className="group relative backdrop-blur-sm rounded-2xl p-8 border transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl bg-zinc-900/30 border-zinc-700 hover:border-zinc-600/70">
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-[#00FF88]/10 to-[#00E676]/10 rounded-full blur-xl group-hover:from-[#00FF88]/20 group-hover:to-[#00E676]/20 transition-all duration-500"></div>
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center text-white bg-gradient-to-r transition-all duration-300 group-hover:scale-110 from-[#00E676] to-[#00A896]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        className="lucide lucide-shield w-8 h-8"
                      >
                        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                      </svg>
                    </div>
                    <div className="text-4xl font-bold text-zinc-200 dark:text-zinc-700 transition-all duration-300 group-hover:text-zinc-300 dark:group-hover:text-zinc-600">
                      02
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                    Connect Your Wallet
                  </h3>
                  <p className="leading-relaxed transition-colors duration-300 text-zinc-300 group-hover:text-zinc-200">
                    Easily connect your wallet to the platform, Supporting all wallets in the EVMChain system.
                  </p>
                </div>
              </div>
              <div className="group relative backdrop-blur-sm rounded-2xl p-8 border transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl bg-zinc-900/30 border-zinc-700 hover:border-zinc-600/70">
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-[#00FF88]/10 to-[#00E676]/10 rounded-full blur-xl group-hover:from-[#00FF88]/20 group-hover:to-[#00E676]/20 transition-all duration-500"></div>
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center text-white bg-gradient-to-r transition-all duration-300 group-hover:scale-110 from-orange-500 to-red-500">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        className="lucide lucide-chart-column w-8 h-8"
                      >
                        <path d="M3 3v16a2 2 0 0 0 2 2h16"></path>
                        <path d="M18 17V9"></path>
                        <path d="M13 17V5"></path>
                        <path d="M8 17v-3"></path>
                      </svg>
                    </div>
                    <div className="text-4xl font-bold text-zinc-200 dark:text-zinc-700 transition-all duration-300 group-hover:text-zinc-300 dark:group-hover:text-zinc-600">
                      03
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                    Start Trading
                  </h3>
                  <p className="leading-relaxed transition-colors duration-300 text-zinc-300 group-hover:text-zinc-200">
                    Explore markets, analyze charts, and execute your first
                    trades with our intuitive platform.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-24 lg:py-32 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-[#00FF88]/10 to-[#00E676]/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-[#00E676]/10 to-[#00A896]/10 rounded-full blur-3xl"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-900/50 via-transparent to-zinc-900/50"></div>
          </div>
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 from-blue-950/50 to-purple-950/50 border border-blue-800/50 rounded-full px-4 py-2 text-sm font-medium text-blue-300 mb-8">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    className="lucide lucide-smartphone w-4 h-4"
                  >
                    <rect
                      width="14"
                      height="20"
                      x="5"
                      y="2"
                      rx="2"
                      ry="2"
                    ></rect>
                    <path d="M12 18h.01"></path>
                  </svg>
                  Download Our App
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                  Trade on the Go
                  <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                    Anytime, Anywhere
                  </span>
                </h2>
                <p className="text-lg md:text-xl mb-8 leading-relaxed text-zinc-300">
                  Experience seamless cryptocurrency trading with our mobile
                  app. Get real-time market data, secure transactions, and
                  professional trading tools in your pocket.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#00FF88] to-[#00E676] rounded-xl flex items-center justify-center mx-auto mb-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        className="lucide lucide-shield w-6 h-6 text-white"
                      >
                        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                      </svg>
                    </div>
                    <h3 className="font-semibold mb-1">Secure Trading</h3>
                    <p className="text-sm text-zinc-400">Bank-level security</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#00FF88] to-[#00E676] rounded-xl flex items-center justify-center mx-auto mb-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        className="lucide lucide-zap w-6 h-6 text-white"
                      >
                        <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
                      </svg>
                    </div>
                    <h3 className="font-semibold mb-1">Lightning Fast</h3>
                    <p className="text-sm text-zinc-400">
                      Instant transactions
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#00FF88] to-[#00E676] rounded-xl flex items-center justify-center mx-auto mb-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        className="lucide lucide-star w-6 h-6 text-white"
                      >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
                      </svg>
                    </div>
                    <h3 className="font-semibold mb-1">User Friendly</h3>
                    <p className="text-sm text-zinc-400">Intuitive interface</p>
                  </div>
                </div>

              </div>
              <div className="order-1 lg:order-2 flex justify-center">
                <div className="relative">
                  <div className="relative w-80 h-[600px] bg-gradient-to-br from-gray-900 to-black rounded-[3rem] p-4 shadow-2xl">
                    <div className="w-full h-full bg-gradient-to-br from-[#00FF88] via-[#00E676] to-[#00A896] rounded-[2.5rem] overflow-hidden relative">
                      <div className="absolute top-0 left-0 right-0 h-12 bg-black/20 flex items-center justify-between px-6 text-white text-sm">
                        <span>9:41</span>
                        <div className="flex items-center gap-1">
                          <div className="w-4 h-2 border border-white/50 rounded-sm">
                            <div className="w-3 h-1 bg-white rounded-sm"></div>
                          </div>
                        </div>
                      </div>
                      <div className="pt-12 p-6 h-full flex flex-col">
                        <div className="text-center text-white mb-8">
                          <h3 className="text-2xl font-bold mb-2">
                            Trading Dashboard
                          </h3>
                          <p className="text-white/80 text-sm">
                            Portfolio Balance
                          </p>
                          <p className="text-3xl font-bold mt-2">$24,567.89</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 mb-6 flex-1">
                          <div className="h-32 relative">
                            <svg
                              className="w-full h-full"
                              viewBox="0 0 300 120"
                            >
                              <path
                                d="M 10 80 Q 50 60 100 70 T 200 50 T 290 30"
                                stroke="white"
                                stroke-width="3"
                                fill="none"
                                stroke-linecap="round"
                              ></path>
                              <defs>
                                <linearGradient
                                  id="chartGradient"
                                  x1="0%"
                                  y1="0%"
                                  x2="0%"
                                  y2="100%"
                                >
                                  <stop
                                    offset="0%"
                                    stop-color="white"
                                    stop-opacity="0.3"
                                  ></stop>
                                  <stop
                                    offset="100%"
                                    stop-color="white"
                                    stop-opacity="0"
                                  ></stop>
                                </linearGradient>
                              </defs>
                              <path
                                d="M 10 80 Q 50 60 100 70 T 200 50 T 290 30 L 290 120 L 10 120 Z"
                                fill="url(#chartGradient)"
                              ></path>
                            </svg>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                            <div className="text-white/80 text-xs mb-1">
                              Buy
                            </div>
                            <div className="text-white font-semibold">BTC</div>
                          </div>
                          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                            <div className="text-white/80 text-xs mb-1">
                              Sell
                            </div>
                            <div className="text-white font-semibold">ETH</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full"></div>
                  </div>
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center shadow-xl">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      className="lucide lucide-download w-8 h-8 text-white"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" x2="12" y1="15" y2="3"></line>
                    </svg>
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-20 h-12 bg-blue-500 rounded-xl flex items-center justify-center shadow-xl">
                    <div className="text-white text-xs font-bold">24/7</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-24 lg:py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#00FF88] via-[#00E676] to-[#00A896]"></div>
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center text-white">
            <div className="">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm font-medium mb-8">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-sparkles w-4 h-4"
                >
                  <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path>
                  <path d="M20 3v4"></path>
                  <path d="M22 5h-4"></path>
                  <path d="M4 17v2"></path>
                  <path d="M5 18H3"></path>
                </svg>
                Start Your Journey
              </div>
              <div className="text-4xl md:text-6xl font-bold mb-6 text-white">
                Ready to Start Trading?
              </div>
              <div className="dark:text-gray-400 text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-white/90 leading-relaxed">
                Join our platform and experience secure cryptocurrency trading
                with professional tools and real-time market data.
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/swap">
                  <a
                    className="group px-8 py-4 bg-white text-[#00E676] hover:bg-gray-100 rounded-2xl font-semibold transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center gap-2"
                    href="javascript:void(0)"
                  >
                    Trade Now
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      className="lucide lucide-arrow-right w-5 h-5 group-hover:translate-x-1 transition-transform"
                    >
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </a>
                </Link>
                <div className="flex items-center gap-4 text-white/80">
                  <div className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      className="lucide lucide-circle-check-big w-5 h-5 text-green-400"
                    >
                      <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                      <path d="m9 11 3 3L22 4"></path>
                    </svg>
                    <span>No Credit Card Required</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      className="lucide lucide-circle-check-big w-5 h-5 text-green-400"
                    >
                      <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                      <path d="m9 11 3 3L22 4"></path>
                    </svg>
                    <span>Free Registration</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <footer className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-[#00E676]/10 to-[#00A896]/10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-[#00FF88]/10 to-[#00E676]/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-[#00E676]/10 to-[#00A896]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="relative z-10">
          <div className="container mx-auto px-4 md:px-6 py-16 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-10 gap-8 md:gap-12">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 mb-6">
                  <img src="/images/logoWithText-dark.png" alt="logo" />
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
                  Dandex is a cryptocurrency exchange platform, where you can
                  trade Bitcoin, Ethereum, Litecoin, and other cryptocurrencies.
                </p>
                <div className="flex items-center gap-3">
                  {socialLinks.map((social, idx) => (
                    <a
                      key={idx}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-600 hover:bg-gray-500 transition-colors duration-300"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
              {menuData.map((section, idx) => (
                <div key={idx} className="lg:col-span-2">
                  <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
                    {section.icon}
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map((link, i) => (
                      <li key={i}>
                        {link.external ? (
                          <Link
                            href={link.url}
                          >
                            <a
                              className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center gap-2 group"
                              href="javascript:void(0)"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-chevron-right w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                              >
                                <path d="m9 18 6-6-6-6"></path>
                              </svg>
                              {link.name}
                            </a>
                          </Link>
                        ) : (
                          <a
                            className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center gap-2 group"
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="lucide lucide-chevron-right w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                            >
                              <path d="m9 18 6-6-6-6"></path>
                            </svg>
                            {link.name}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="border-t border-white/10 bg-black/20 backdrop-blur-sm">
            <div className="container mx-auto px-4 md:px-6 py-6">
              <div className="flex flex-col md:flex-row justify-center items-center gap-4">
                <div className="text-gray-400 text-sm text-center md:text-left">
                  © 2025 dandex. All rights reserved.
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </Box >
  );
};

export default Home;
