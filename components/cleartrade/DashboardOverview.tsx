"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type React from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { RadialBar, RadialBarChart, ResponsiveContainer, Tooltip } from "recharts"
import { Plus, TrendingUp, TrendingDown, AlertTriangle, Bell, MessageCircle, Bot } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { useState } from "react"

const initialHoldings = [
  { asset: "NIFTY 50 ETF", type: "ETF", qty: 10, value: "₹18,500", change: "+2.3%" },
  { asset: "Axis Bluechip", type: "Mutual Fund", qty: 120, value: "₹32,000", change: "+1.8%" },
  { asset: "TCS", type: "Stock", qty: 5, value: "₹18,200", change: "-0.5%" },
  { asset: "Reliance", type: "Stock", qty: 8, value: "₹24,800", change: "+3.2%" },
  { asset: "HDFC Bank", type: "Stock", qty: 12, value: "₹19,200", change: "+1.1%" },
  { asset: "Infosys", type: "Stock", qty: 15, value: "₹22,500", change: "+2.7%" },
  { asset: "ITC", type: "Stock", qty: 25, value: "₹11,250", change: "-1.2%" },
  { asset: "ICICI Bank", type: "Stock", qty: 10, value: "₹12,100", change: "+0.8%" },
  { asset: "SBI", type: "Stock", qty: 20, value: "₹13,400", change: "+1.5%" },
  { asset: "Bajaj Finance", type: "Stock", qty: 3, value: "₹21,600", change: "+4.1%" },
  { asset: "Asian Paints", type: "Stock", qty: 6, value: "₹18,900", change: "-0.3%" },
  { asset: "Maruti Suzuki", type: "Stock", qty: 4, value: "₹44,800", change: "+2.9%" },
  { asset: "Wipro", type: "Stock", qty: 18, value: "₹9,720", change: "+1.4%" },
  { asset: "L&T", type: "Stock", qty: 7, value: "₹24,150", change: "+3.8%" },
  { asset: "Gold ETF", type: "ETF", qty: 50, value: "₹31,500", change: "+0.6%" },
]

const riskAnalysisData = [
  {
    stock: "Aster DM",
    symbol: "ASTERDM",
    riskScore: 72,
    volatility: "High",
    beta: 1.45,
    analysis: "Healthcare sector showing strong growth. Recent expansion in GCC markets positive.",
    recommendation: "Hold with upside potential",
  },
  {
    stock: "TCS",
    symbol: "TCS",
    riskScore: 45,
    volatility: "Low",
    beta: 0.85,
    analysis: "Stable IT giant with consistent performance. Strong digital transformation pipeline.",
    recommendation: "Buy on dips",
  },
  {
    stock: "Reliance",
    symbol: "RIL",
    riskScore: 58,
    volatility: "Medium",
    beta: 1.12,
    analysis: "Diversified conglomerate with strong retail and telecom presence.",
    recommendation: "Long-term hold",
  },
]

const newsData = [
  {
    title: "TCS Acquires Darshita Southern India for ₹22.5 Billion",
    summary: "TCS expands delivery center capabilities with major acquisition despite being among top losers",
    source: "Equity Master",
    time: "1 hour ago",
    sentiment: "neutral",
    relatedStock: "TCS",
  },
  {
    title: "Reliance Industries Leads Market Gains",
    summary: "RIL gains 0.6% pushing Nifty above 25,200. Jefferies sets target price at ₹1,670",
    source: "Mint",
    time: "2 hours ago",
    sentiment: "positive",
    relatedStock: "Reliance",
  },
  {
    title: "HDFC Bank Among Top Gainers",
    summary: "HDFC Bank adds 0.5% leading advances. Jefferies target price ₹1,200 despite margin concerns",
    source: "Economic Times",
    time: "3 hours ago",
    sentiment: "positive",
    relatedStock: "HDFC Bank",
  },
  {
    title: "Infosys Opens Advanced AI Center in Hubballi",
    summary: "New AI, cybersecurity, and spacetech center launched. Q3 results meeting scheduled July 23",
    source: "Economic Times",
    time: "4 hours ago",
    sentiment: "positive",
    relatedStock: "Infosys",
  },
  {
    title: "ITC Rises 1-2% Leading Market Advances",
    summary: "ITC shows strong performance lifting Sensex 100 points higher with Nifty above 24,500",
    source: "Economic Times",
    time: "5 hours ago",
    sentiment: "positive",
    relatedStock: "ITC",
  },
  {
    title: "Nifty 50 Hits New High at 25,114 Points",
    summary: "Indian markets continue their upward trajectory with Nifty gaining 0.43% and Sensex up 0.44%",
    source: "Moneycontrol",
    time: "6 hours ago",
    sentiment: "positive",
    relatedStock: "Market",
  },
  {
    title: "GST Overhaul Fuels Stock Market Rally",
    summary: "Sensex jumps nearly 900 points as insurance stocks gain over 9% on GST exemption news",
    source: "The Hindu",
    time: "8 hours ago",
    sentiment: "positive",
    relatedStock: "Market",
  },
]

const diversificationData = [
  { sector: "Technology", allocation: 35, value: "₹1,19,952", color: "#3b82f6" },
  { sector: "Banking", allocation: 25, value: "₹85,680", color: "#10b981" },
  { sector: "Consumer Goods", allocation: 15, value: "₹51,408", color: "#f59e0b" },
  { sector: "Healthcare", allocation: 10, value: "₹34,272", color: "#ef4444" },
  { sector: "Energy", allocation: 8, value: "₹27,418", color: "#8b5cf6" },
  { sector: "ETFs/Gold", allocation: 7, value: "₹23,990", color: "#06b6d4" },
]

const aiChatMessages = [
  {
    type: "ai",
    message: "Good morning! Your portfolio is up 2.1% today. TCS acquisition news might impact your holdings.",
    time: "9:30 AM",
  },
]

const riskData = [{ name: "Risk", value: 68, fill: "#f59e0b" }] // amber for moderate-high risk

const aiAlerts = [
  {
    title: "Reliance - Earnings Beat Expected",
    description: "Q3 results show 15% YoY growth. Consider increasing position.",
    severity: "positive",
    stock: "RIL",
  },
  {
    title: "ITC - Regulatory Risk Alert",
    description: "New tobacco regulations may impact margins. Monitor closely.",
    severity: "warning",
    stock: "ITC",
  },
  {
    title: "TCS - Technical Breakout",
    description: "Stock crossed 200-day MA with strong volume. Bullish signal.",
    severity: "positive",
    stock: "TCS",
  },
  {
    title: "Banking Sector Alert",
    description: "RBI policy meeting next week. Expect volatility in bank stocks.",
    severity: "neutral",
    stock: "BANKING",
  },
  {
    title: "Maruti - Supply Chain Update",
    description: "Chip shortage concerns easing. Production ramp-up expected.",
    severity: "positive",
    stock: "MARUTI",
  },
]

function cellColor(code: string) {
  if (code === "pos") return "bg-emerald-500/70"
  if (code === "neg") return "bg-rose-500/70"
  return "bg-zinc-500/50"
}

function getChangeIcon(change: string) {
  if (change.startsWith("+")) return <TrendingUp className="h-4 w-4 text-green-500" />
  if (change.startsWith("-")) return <TrendingDown className="h-4 w-4 text-red-500" />
  return null
}

function getAlertIcon(severity: string) {
  switch (severity) {
    case "positive":
      return <TrendingUp className="h-4 w-4 text-green-500" />
    case "warning":
      return <AlertTriangle className="h-4 w-4 text-yellow-500" />
    default:
      return <Bell className="h-4 w-4 text-blue-500" />
  }
}

function getAlertBadge(severity: string) {
  switch (severity) {
    case "positive":
      return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Bullish</Badge>
    case "warning":
      return <Badge variant="destructive">Warning</Badge>
    default:
      return <Badge variant="secondary">Info</Badge>
  }
}

function getSentimentColor(sentiment: string) {
  if (sentiment === "positive") return "bg-emerald-500/70 border-emerald-500/50"
  if (sentiment === "negative") return "bg-rose-500/70 border-rose-500/50"
  return "bg-zinc-500/50 border-zinc-500/30"
}

function getSentimentIcon(sentiment: string) {
  if (sentiment === "positive") return <TrendingUp className="h-3 w-3 text-emerald-400" />
  if (sentiment === "negative") return <TrendingDown className="h-3 w-3 text-rose-400" />
  return <div className="h-3 w-3 rounded-full bg-zinc-400" />
}

function getNewsSentimentColor(sentiment: string) {
  if (sentiment === "positive") return "border-l-green-500"
  if (sentiment === "negative") return "border-l-red-500"
  return "border-l-blue-500"
}

export function DashboardOverview() {
  const [holdings, setHoldings] = useState(initialHoldings)
  const [isAddStockOpen, setIsAddStockOpen] = useState(false)
  const [newStock, setNewStock] = useState("")
  const [selectedRiskStock, setSelectedRiskStock] = useState(riskAnalysisData[0])
  const [chatInput, setChatInput] = useState("")
  const [chatMessages, setChatMessages] = useState(aiChatMessages)

  const addStock = () => {
    if (newStock.trim()) {
      const newHolding = {
        asset: newStock,
        type: "Stock",
        qty: 10,
        value: "₹15,000",
        change: "+1.2%",
      }
      setHoldings([...holdings, newHolding])
      setNewStock("")
      setIsAddStockOpen(false)
    }
  }

  const sendChatMessage = () => {
    if (chatInput.trim()) {
      const userMessage = {
        type: "user" as const,
        message: chatInput,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }

      const updatedMessages = [...chatMessages, userMessage]

      let aiResponse = ""
      if (chatInput.toLowerCase().includes("reliance")) {
        aiResponse =
          "Based on your current portfolio analysis and market conditions, here are some key considerations for Reliance Industries: Current Analysis: Reliance is showing moderate volatility in today's market. Your portfolio already has 15% exposure to large-cap stocks. Current price: ₹2,847 (up 1.2% today). Recommendation: Given your current diversification, I'd suggest a cautious approach. Consider adding small positions (2-3% of portfolio) rather than large investments to maintain balanced diversification. Risk Level: Medium | Time Horizon: Long-term recommended."
      } else if (chatInput.toLowerCase().includes("portfolio")) {
        aiResponse =
          "Your portfolio is well-diversified across sectors with a total value of ₹3,42,720. Current allocation shows 35% in Technology, 25% in Banking, and 15% in Consumer Goods. Your risk score is 68/100 (Moderate-High). Consider rebalancing if any sector exceeds 40% allocation."
      } else if (chatInput.toLowerCase().includes("risk")) {
        aiResponse =
          "Your current portfolio risk score is 68/100, indicating moderate-high risk. This is primarily due to your technology sector concentration (35%). Consider diversifying into defensive sectors like utilities or consumer staples to reduce overall portfolio volatility."
      } else {
        aiResponse =
          "I'm here to help with your investment decisions. You can ask me about specific stocks, portfolio analysis, risk assessment, or market trends. What would you like to know more about?"
      }

      const aiMessage = {
        type: "ai" as const,
        message: aiResponse,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }

      setChatMessages([...updatedMessages, aiMessage])
      setChatInput("")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      sendChatMessage()
    }
  }

  const stockSentiments = holdings
    .filter((h) => h.type === "Stock")
    .map((h) => ({
      symbol: h.asset.replace(/\s+/g, "").substring(0, 6).toUpperCase(),
      name: h.asset,
      sentiment: h.change.startsWith("+") ? "positive" : h.change.startsWith("-") ? "negative" : "neutral",
      change: h.change,
    }))

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-5">
        <Card className="md:col-span-3">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Portfolio Snapshot</CardTitle>
            <Badge variant="outline" className="text-green-400 border-green-500/30">
              Total: ₹3,42,720
            </Badge>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Asset</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Qty</TableHead>
                  <TableHead className="text-right">Value</TableHead>
                  <TableHead className="text-right">Change</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {holdings.map((h, index) => (
                  <TableRow key={`${h.asset}-${index}`}>
                    <TableCell className="font-medium">{h.asset}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs">
                        {h.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{h.qty}</TableCell>
                    <TableCell className="text-right font-medium">{h.value}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        {getChangeIcon(h.change)}
                        <span
                          className={
                            h.change.startsWith("+")
                              ? "text-green-400"
                              : h.change.startsWith("-")
                                ? "text-red-400"
                                : "text-gray-400"
                          }
                        >
                          {h.change}
                        </span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Risk Meter</CardTitle>
            </CardHeader>
            <CardContent className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart data={riskData} innerRadius="60%" outerRadius="90%" startAngle={90} endAngle={-270}>
                  <RadialBar minAngle={15} dataKey="value" clockWise cornerRadius={8} />
                  <Tooltip />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="mt-2 text-center">
                <div className="text-2xl font-bold text-amber-400">68/100</div>
                <div className="text-sm text-muted-foreground">Moderate-High Risk</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>AI Alerts</CardTitle>
              <Badge variant="outline" className="text-xs">
                {aiAlerts.length} Active
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4 max-h-64 overflow-y-auto">
              {aiAlerts.map((alert, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-muted/20 border border-muted/30">
                  {getAlertIcon(alert.severity)}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-medium text-sm truncate">{alert.title}</p>
                      {getAlertBadge(alert.severity)}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{alert.description}</p>
                    <Badge variant="outline" className="text-xs mt-2">
                      {alert.stock}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Investment Risk Analyzer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-2 mb-4">
                {riskAnalysisData.map((stock) => (
                  <Button
                    key={stock.symbol}
                    variant={selectedRiskStock.symbol === stock.symbol ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedRiskStock(stock)}
                  >
                    {stock.symbol}
                  </Button>
                ))}
              </div>

              <div className="p-4 rounded-lg bg-muted/20 border">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">{selectedRiskStock.stock}</h3>
                  <Badge
                    variant={
                      selectedRiskStock.riskScore > 70
                        ? "destructive"
                        : selectedRiskStock.riskScore > 50
                          ? "secondary"
                          : "default"
                    }
                  >
                    Risk: {selectedRiskStock.riskScore}/100
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Volatility</p>
                    <p className="font-medium">{selectedRiskStock.volatility}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Beta</p>
                    <p className="font-medium">{selectedRiskStock.beta}</p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-3">{selectedRiskStock.analysis}</p>

                <Badge variant="outline" className="text-green-400 border-green-500/30">
                  {selectedRiskStock.recommendation}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>News & Social Media Feed Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {newsData.map((news, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg bg-muted/20 border-l-4 ${getNewsSentimentColor(news.sentiment)}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm mb-1">{news.title}</h4>
                      <p className="text-xs text-muted-foreground mb-2">{news.summary}</p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="outline" className="text-xs">
                          {news.source}
                        </Badge>
                        <Badge variant="outline" className="text-xs bg-blue-500/10 text-blue-400 border-blue-500/30">
                          {news.relatedStock}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{news.time}</span>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        news.sentiment === "positive"
                          ? "text-xs text-green-400 border-green-500/30"
                          : news.sentiment === "negative"
                            ? "text-xs text-red-400 border-red-500/30"
                            : "text-xs text-blue-400 border-blue-500/30"
                      }
                    >
                      {news.sentiment}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Market Sentiment Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-2 mb-4">
              {stockSentiments.map((stock, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg border-2 ${getSentimentColor(stock.sentiment)} flex flex-col items-center justify-center text-center`}
                >
                  <div className="flex items-center gap-1 mb-1">
                    {getSentimentIcon(stock.sentiment)}
                    <span className="text-xs font-bold">{stock.symbol}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{stock.change}</span>
                </div>
              ))}
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Market sentiment based on your portfolio holdings</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            Personalized Advisor Bot (AI Chat)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="max-h-64 overflow-y-auto space-y-3 p-3 rounded-lg bg-muted/10 border">
              {chatMessages.map((msg, index) => (
                <div key={index} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      msg.type === "user" ? "bg-blue-600 text-white" : "bg-muted/50 border"
                    }`}
                  >
                    <p className="text-sm">{msg.message}</p>
                    <p className="text-xs opacity-70 mt-1">{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <Input
                placeholder="Ask about your portfolio..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
              />
              <Button size="sm" className="px-3" onClick={sendChatMessage}>
                <MessageCircle className="h-4 w-4" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" className="text-xs bg-transparent">
                Portfolio Analysis
              </Button>
              <Button variant="outline" size="sm" className="text-xs bg-transparent">
                Risk Assessment
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Expand Your Portfolio</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">
                Discover new investment opportunities based on your risk profile and market trends.
              </p>
            </div>
            <Dialog open={isAddStockOpen} onOpenChange={setIsAddStockOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4" />
                  Add Stocks
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Stock</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter stock name (e.g., AsterDM)"
                      value={newStock}
                      onChange={(e) => setNewStock(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && addStock()}
                    />
                    <Button onClick={addStock} disabled={!newStock.trim()}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Add stocks to your portfolio for tracking and analysis
                  </p>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="p-4 rounded-lg bg-muted/20 border border-muted/30 text-center">
              <TrendingUp className="h-6 w-6 text-green-400 mx-auto mb-2" />
              <p className="text-sm font-medium">Top Gainers</p>
              <p className="text-xs text-muted-foreground">High momentum stocks</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/20 border border-muted/30 text-center">
              <AlertTriangle className="h-6 w-6 text-yellow-400 mx-auto mb-2" />
              <p className="text-sm font-medium">AI Recommendations</p>
              <p className="text-xs text-muted-foreground">ML-powered picks</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/20 border border-muted/30 text-center">
              <Bell className="h-6 w-6 text-blue-400 mx-auto mb-2" />
              <p className="text-sm font-medium">Sector Rotation</p>
              <p className="text-xs text-muted-foreground">Trending sectors</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/20 border border-muted/30 text-center">
              <TrendingDown className="h-6 w-6 text-red-400 mx-auto mb-2" />
              <p className="text-sm font-medium">Value Picks</p>
              <p className="text-xs text-muted-foreground">Undervalued stocks</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
