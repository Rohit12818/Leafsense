import React from "react";
import { motion } from "motion/react";
import { Leaf, Globe } from "lucide-react";
import { useI18n } from "../i18n";

export default function Navbar() {
  const { language, setLanguage, t } = useI18n();

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-xl border-b border-white/10"
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-green-500 rounded-lg">
            <Leaf className="w-5 h-5 text-black" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">LeafSense</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">{t("home")}</a>
          <a href="#analysis" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">{t("analysis")}</a>
          <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">{t("technology")}</a>
          <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">{t("contact")}</a>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/10">
            <Globe className="w-4 h-4 text-gray-400" />
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
            >
              <option value="en" className="bg-zinc-900">EN</option>
              <option value="hi" className="bg-zinc-900">HI</option>
              <option value="te" className="bg-zinc-900">TE</option>
              <option value="ta" className="bg-zinc-900">TA</option>
            </select>
          </div>

          <button className="px-5 py-2 bg-white text-black rounded-full text-sm font-bold hover:bg-green-400 transition-colors">
            {t("getStarted")}
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
