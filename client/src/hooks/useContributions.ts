// import { useState } from "react";
// import { getBadges, getHistory, getScore } from "@/api/contributions";

// // client/src/hooks/useContributions.ts
// export const useContributions = () => {
//   const [score, setScore] = useState(0);
//   const [history, setHistory] = useState([]);
//   const [badges, setBadges] = useState([]);

//   const loadScore = async () => {
//   const res = await getScore();
//   console.log("⭐ SCORE FROM BACKEND:", res.data.score);
//   setScore(res.data.score);
// };

//   const loadHeatmap = async () => {};
  
//   const loadHistory = async () => {
//   const res = await getHistory();
//   console.log("📜 HISTORY FROM BACKEND:", res.data);
//   setHistory(res.data);
// };

  
//   const loadBadges = async () => {
//   const res = await getBadges();
//   console.log("🏆 BADGES FROM BACKEND:", res.data);
//   setBadges(res.data);
// };


//   return {
//     score,
//     history,
//     badges,
//     loadScore,
//     loadHeatmap,
//     loadHistory,
//     loadBadges,
//   };
// };

import { useState, useCallback } from "react";
import { getBadges, getHistory, getHeatmap, getScore } from "@/api/contributions";

export const useContributions = () => {
  const [score, setScore] = useState<number>(0);
  const [weeklyCount, setWeeklyCount] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);

  const [heatmap, setHeatmap] = useState<Record<string, number>>({});
  const [history, setHistory] = useState<any[]>([]);
  const [badges, setBadges] = useState<any[]>([]);

  const loadScore = useCallback(async () => {
    const res = await getScore();
  
    setScore(res.score);
    setWeeklyCount(res.weeklyCount);
    setStreak(res.streak);
  }, []);
  const loadHeatmap = useCallback(async () => {
    try {
      const res = await getHeatmap();
  
      if (
        res &&
        typeof res === "object" &&
        !Array.isArray(res)
      ) {
        setHeatmap(res.heatmap || {});
      } else {
        setHeatmap({});
      }
    } catch (err) {
      console.error(err);
      setHeatmap({});
    }
  }, []);

  const loadHistory = useCallback(async () => {
  const res = await getHistory();
  setHistory(Array.isArray(res) ? res : []);  // ✅ Ensure it's always an array
}, []);

  const loadBadges = useCallback(async () => {
  const res = await getBadges();
  setBadges(Array.isArray(res) ? res : []);  // ✅ Ensure it's always an array
}, []);
  return {
    score,
    weeklyCount,
    streak,
    heatmap,
    history,
    badges,
    loadScore,
    loadHeatmap,
    loadHistory,
    loadBadges,
  };
};
