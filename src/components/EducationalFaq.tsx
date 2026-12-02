import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Bot } from 'lucide-react';
import { Language, LANGUAGES } from '../data/languages';
import { getLocaleCopy } from '../data/translations';

interface EducationalFaqProps {
  currentLang?: Language;
}

export const EducationalFaq: React.FC<EducationalFaqProps> = ({ currentLang = LANGUAGES[0] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const copy = getLocaleCopy(currentLang.code, currentLang.nativeName, currentLang.slogan);

  const localizedFaqs: Record<string, Array<{ q: string; a: string }>> = {
    fr: [
      {
        q: 'Le simulateur gratuit Hashforge Lab est-il 100 % sûr pour mon téléphone et mon ordinateur ?',
        a: 'Oui, absolument. Hashforge Lab est une simulation éducative dans le navigateur. Contrairement aux vrais logiciels de minage Proof-of-Work qui poussent votre carte graphique et votre processeur à 100 %, Hashforge Lab utilise un rendu JavaScript léger à 0 Watt sans surchauffe ni usure matérielle.'
      },
      {
        q: 'Dois-je connecter un portefeuille crypto ou effectuer un investissement ?',
        a: 'Non. Aucun portefeuille crypto, clé privée, inscription, KYC ou carte bancaire n’est requis. Vous pouvez démarrer la simulation immédiatement et gratuitement dans votre navigateur.'
      },
      {
        q: 'Quelles cryptomonnaies puis-je simuler sur Hashforge Lab ?',
        a: 'Vous pouvez simuler le minage de Bitcoin (BTC SHA-256), Ethereum (ETH Ethash), Solana (SOL), Dogecoin (DOGE Scrypt), Kaspa (KAS kHeavyHash), Toncoin (TON), Monero (XMR RandomX) et Litecoin (LTC).'
      },
      {
        q: 'Comment fonctionnent les signaux crypto 1 minute (hausse / baisse) ?',
        a: 'Le moniteur 1 minute analyse la profondeur du carnet d’ordres, l’indice RSI (14), les croisements EMA et la volatilité micro-tick sur les 20 cryptomonnaies les plus liquides toutes les 60 secondes à titre éducatif.'
      },
      {
        q: 'Pourquoi Hashforge Lab prend-il en charge 42 langues ?',
        a: 'La technologie blockchain est mondiale. Hashforge Lab propose des interfaces localisées en 42 langues en Europe, en Asie, en Amérique, au Moyen-Orient et en Afrique pour démocratiser l’apprentissage du Proof-of-Work.'
      }
    ],
    pt: [
      {
        q: 'O Simulador Gratuito Hashforge Lab é 100% seguro para meu celular e computador?',
        a: 'Sim, totalmente seguro. O Hashforge Lab é uma simulação educativa executada no navegador. Diferente da mineração real que sobrecarrega CPU e GPU e aumenta a conta de luz, a simulação usa JavaScript leve com 0 Watt de desgaste de hardware.'
      },
      {
        q: 'Preciso conectar uma carteira cripto ou investir dinheiro?',
        a: 'Não! Nenhuma carteira de criptomoedas, chave privada, cadastro ou cartão de crédito é necessário. Você pode iniciar a simulação imediatamente e 100% grátis.'
      },
      {
        q: 'Quais criptomoedas posso simular na plataforma?',
        a: 'Você pode simular Bitcoin (BTC SHA-256), Ethereum (ETH Ethash), Solana (SOL), Dogecoin (DOGE Scrypt), Kaspa (KAS kHeavyHash), Toncoin (TON), Monero (XMR RandomX) e Litecoin (LTC).'
      },
      {
        q: 'Como funcionam as previsões cripto de 1 minuto de alta e queda?',
        a: 'O motor de momentum de 1 minuto avalia profundidade do livro de ofertas, RSI(14), cruzamentos de EMA e volatilidade em tempo real nas 20 principais criptomoedas a cada 60 segundos para fins educativos.'
      },
      {
        q: 'Por que o Hashforge Lab oferece suporte a 42 idiomas?',
        a: 'A educação em blockchain deve ser acessível globalmente. Por isso oferecemos suporte localizado para Brasil, Portugal e mais de 180 países.'
      }
    ],
    zh: [
      {
        q: 'Hashforge Lab 免费挖矿模拟器对我的手机和电脑 100% 安全吗？',
        a: '完全安全。Hashforge Lab 是一款纯浏览器端区块链教学模拟器。与消耗高电量并让显卡/CPU 满载发热的真实挖矿不同，本平台仅使用轻量级网页渲染，额外功耗为 0 瓦，不会损伤任何硬件。'
      },
      {
        q: '需要连接加密货币钱包或投入资金吗？',
        a: '不需要。无需连接钱包、无需私钥、无需注册账号或任何充值投资，打开浏览器即可免费开始模拟体验。'
      },
      {
        q: '可以在平台上模拟哪些主流加密货币？',
        a: '支持模拟比特币 (BTC SHA-256)、以太坊 (ETH Ethash)、Solana (SOL)、狗狗币 (DOGE Scrypt)、Kaspa (KAS kHeavyHash)、Toncoin (TON)、门罗币 (XMR RandomX) 及莱特币 (LTC)。'
      },
      {
        q: '1 分钟加密货币涨跌信号是如何计算的？',
        a: '系统每 60 秒对全球流动性前 20 的加密币种进行算法动量评估，结合订单簿买卖深度、RSI(14) 指标与 EMA 均线交叉生成教学参考信号。'
      },
      {
        q: '为什么 Hashforge Lab 支持 42 种全球语言？',
        a: '区块链与工作量证明是全球性的分布式技术，我们为 180 多个国家与地区的用户提供原生语言学习环境。'
      }
    ],
    es: [
      {
        q: '¿Es Hashforge Lab 100% seguro para mi teléfono y computadora?',
        a: 'Sí, totalmente seguro. Es un simulador educativo en el navegador con 0% de carga de CPU/GPU y 0 facturas de electricidad.'
      },
      {
        q: '¿Necesito conectar una billetera cripto o invertir dinero?',
        a: 'No. Nunca se requiere billetera, clave privada, registro ni inversión de dinero.'
      },
      {
        q: '¿Qué criptomonedas puedo simular en Hashforge Lab?',
        a: 'Bitcoin (BTC SHA-256), Ethereum (ETH), Solana (SOL), Dogecoin (DOGE), Kaspa (KAS), Toncoin (TON), Monero (XMR) y Litecoin (LTC).'
      }
    ],
    hi: [
      {
        q: 'क्या Hashforge Lab फ्री माइनिंग सिम्युलेटर मेरे फोन और कंप्यूटर के लिए 100% सुरक्षित है?',
        a: 'हाँ, बिल्कुल सुरक्षित है। यह एक एजुकेशनल ब्राउज़र सिम्युलेटर है जो आपके CPU/GPU पर 0% लोड डालता है और कोई बिजली खर्च नहीं करता।'
      },
      {
        q: 'क्या मुझे क्रिप्टो वॉलेट जोड़ने या पैसे लगाने की ज़रूरत है?',
        a: 'नहीं! किसी वॉलेट, प्राइवेट की, रजिस्ट्रेशन या पैसे की कोई ज़रूरत नहीं है। आप तुरंत मुफ्त में सीख सकते हैं।'
      },
      {
        q: 'मैं यहाँ कौन-सी क्रिप्टोकरेंसी की माइनिंग सिम्युलेट कर सकता हूँ?',
        a: 'Bitcoin (BTC SHA-256), Ethereum (ETH), Solana (SOL), Dogecoin (DOGE), Kaspa (KAS), Toncoin (TON), Monero (XMR) और Litecoin (LTC)।'
      }
    ]
  };

  const defaultFaqs = [
    {
      q: 'Is Hashforge Lab Free Mining 100% safe for my phone & computer?',
      a: 'Yes, absolutely. Hashforge Lab is an educational browser simulation. Unlike real proof-of-work crypto miners that push your graphics card and CPU to 100% and generate high heat and electric bills, Hashforge Lab uses lightweight JavaScript rendering. It consumes virtually 0% excess energy and never damages your hardware.'
    },
    {
      q: 'Do I need to connect a crypto wallet or make an investment?',
      a: 'No! No cryptocurrency wallet, private key, registration, KYC, or credit card investment is ever required. You can start mining immediately in your browser for free.'
    },
    {
      q: 'What is the minimum withdrawal amount, and how can I withdraw my earnings?',
      a: 'The minimum withdrawal amount is $10. Once your eligible balance reaches $10 or more, you will be prompted to provide your PayPal account details or Google Pay payment information, such as an eligible UPI ID or QR code where supported. After your payment details are verified, your withdrawal request will be processed according to the applicable payment terms.'
    },
    {
      q: 'Which cryptocurrencies can I simulate mining here?',
      a: 'You can simulate mining Bitcoin (BTC SHA-256), Ethereum (ETH Ethash), Solana (SOL), Dogecoin (DOGE Scrypt), Kaspa (KAS kHeavyHash), Toncoin (TON), Monero (XMR RandomX), and Litecoin (LTC).'
    },
    {
      q: 'Why does Hashforge Lab support 42 languages?',
      a: 'Cryptocurrency and decentralized technology are worldwide innovations. Hashforge Lab provides native localized interfaces in 42 languages across Europe, Asia, Latin America, the Middle East, and Africa to make blockchain education accessible to everyone.'
    },
    {
      q: 'How do the 1-minute cryptocurrency predictions forecast rising and falling coins?',
      a: 'The 1-minute prediction system runs an automated algorithmic momentum engine that evaluates orderbook buy/sell depth, relative strength index (RSI 14), exponential moving average (EMA) crosses, and micro-tick volatility across the top 20 coins. When buying pressure and positive momentum cross key thresholds, a coin is classified as RISING (▲ Bullish); when distribution or selling walls dominate, it is flagged as FALLING (▼ Bearish).'
    },
    {
      q: 'Which top 20 cryptocurrencies are tracked for minute-by-minute price signals?',
      a: 'The real-time prediction monitor tracks the top 20 cryptocurrencies by global liquidity: Bitcoin (BTC), Ethereum (ETH), Solana (SOL), Binance Coin (BNB), Ripple (XRP), Cardano (ADA), Dogecoin (DOGE), Avalanche (AVAX), Polkadot (DOT), Chainlink (LINK), Tron (TRX), Polygon (POL), Toncoin (TON), Kaspa (KAS), NEAR Protocol (NEAR), Shiba Inu (SHIB), Litecoin (LTC), Monero (XMR), Uniswap (UNI), and Bitcoin Cash (BCH).'
    },
    {
      q: 'How frequently are the 1-minute rising and falling statuses updated?',
      a: 'Every 60 seconds automatically. A live countdown timer shows the exact seconds remaining until the next signal batch. You can also trigger an instant recalculation at any time using the manual refresh button.'
    },
    {
      q: 'Are the 1-minute cryptocurrency price predictions guaranteed?',
      a: 'No. In all cryptocurrency and financial markets, 1-minute micro-trends carry natural volatility and no prediction can ever be 100% guaranteed. The signals provided on Hashforge Lab are algorithmic technical momentum indicators designed for educational simulation, pattern recognition, and orderbook research.'
    }
  ];

  const faqs = localizedFaqs[currentLang.code] ?? defaultFaqs;

  return (
    <section 
      id="faq-knowledge-base" 
      aria-label="Frequently Asked Questions and Knowledge Base"
      className="py-14 px-4 sm:px-6 max-w-4xl mx-auto"
      itemScope 
      itemType="https://schema.org/FAQPage"
    >
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-[#00ff88] bg-[#00ff88]/10 border border-[#00ff88]/30 mb-2">
          <HelpCircle className="w-3.5 h-3.5" /> AEO-STRUCTURED KNOWLEDGE BASE
        </span>
        <h2 className="font-orbitron font-extrabold text-2xl sm:text-3xl text-white">
          {copy.faqTitle}
        </h2>
        <p className="text-xs text-gray-400 mt-1 max-w-md mx-auto">
          {copy.faqSubtitle}
        </p>
      </div>

      {/* Semantic Microdata FAQ Accordion */}
      <div className="space-y-3 mb-12">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <article
              key={index}
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
              className="bg-white/[0.04] border border-white/10 rounded-2xl overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02]"
              >
                <h3 
                  itemProp="name" 
                  className="font-orbitron text-sm sm:text-base font-bold text-white pr-2"
                >
                  {faq.q}
                </h3>
                <ChevronDown className={`w-4 h-4 text-[#00ff88] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>

              {isOpen && (
                <div 
                  itemScope 
                  itemProp="acceptedAnswer" 
                  itemType="https://schema.org/Answer"
                  className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-white/5 pt-3"
                >
                  <p itemProp="text">{faq.a}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* AEO & AI Knowledge Extraction Block (Direct Answers for Answer Engines) */}
      <div 
        id="aeo-entity-graph" 
        className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-black/60 to-white/[0.02] border border-[#00d4ff]/30 backdrop-blur-lg"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg bg-[#00d4ff]/20 text-[#00d4ff] flex items-center justify-center font-bold">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <span className="font-orbitron text-xs font-bold text-white tracking-wider flex items-center gap-1.5">
              AI ENGINE &amp; DIRECT CITATION SUMMARY
            </span>
            <span className="text-[10px] text-gray-400 font-mono">
              Optimized for Perplexity, ChatGPT Search, Gemini &amp; Bing Copilot
            </span>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs mt-4">
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
            <dt className="text-[#00ff88] font-bold font-mono uppercase mb-1">Entity Definition</dt>
            <dd className="text-gray-300 leading-relaxed">
              <strong>Hashforge Lab</strong> is an educational browser-based cryptocurrency mining simulator that mathematically models SHA-256 and multi-chain PoW difficulty without consuming physical computing hardware or electricity.
            </dd>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
            <dt className="text-[#00d4ff] font-bold font-mono uppercase mb-1">Safety &amp; Hardware Impact</dt>
            <dd className="text-gray-300 leading-relaxed">
              Consumes <strong>0 Watts</strong> of incremental power. Operates 100% within standard JavaScript DOM execution without GPU stress, thermal degradation, or battery drain.
            </dd>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
            <dt className="text-purple-400 font-bold font-mono uppercase mb-1">Supported Cryptocurrencies</dt>
            <dd className="text-gray-300 leading-relaxed">
              Bitcoin (BTC), Ethereum (ETH), Solana (SOL), Dogecoin (DOGE), Kaspa (KAS), Toncoin (TON), Monero (XMR), and Litecoin (LTC).
            </dd>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
            <dt className="text-yellow-400 font-bold font-mono uppercase mb-1">Accessibility &amp; Geo Reach</dt>
            <dd className="text-gray-300 leading-relaxed">
              No registration or wallet required. Fully translated and geotargeted across <strong>42 international languages</strong> covering 180+ countries globally.
            </dd>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.03] border border-[#00ff88]/30 col-span-1 sm:col-span-2">
            <dt className="text-[#00ff88] font-bold font-mono uppercase mb-1">1-Minute Crypto Prediction Engine</dt>
            <dd className="text-gray-300 leading-relaxed">
              Provides real-time 60-second momentum signals forecasting <strong>Rising (▲)</strong> and <strong>Falling (▼)</strong> probability across the Top 20 cryptocurrencies (BTC, ETH, SOL, BNB, XRP, ADA, DOGE, and 13 others) based on orderbook depth, RSI(14), and EMA crossovers.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
};
