import { createContext, useContext, useEffect, useState } from "react";

type GameContextType = {
  coins: number;
  setCoins: React.Dispatch<React.SetStateAction<number>>;
  xp: number;
  setXp: React.Dispatch<React.SetStateAction<number>>;
  level: number;
  setLevel: React.Dispatch<React.SetStateAction<number>>;
  inventory: number[];
  setInventory: React.Dispatch<React.SetStateAction<number[]>>;
};

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [coins, setCoins] = useState<number>(() => {
    try {
      const savedGame = localStorage.getItem("glowy-game");
      if (!savedGame) return 100;

      const parsed = JSON.parse(savedGame) as {
        coins?: number;
      };

      return typeof parsed.coins === "number" ? parsed.coins : 100;
    } catch {
      return 100;
    }
  });

  const [xp, setXp] = useState<number>(() => {
    try {
      const savedGame = localStorage.getItem("glowy-game");
      if (!savedGame) return 0;

      const parsed = JSON.parse(savedGame) as {
        xp?: number;
      };

      return typeof parsed.xp === "number" ? parsed.xp : 0;
    } catch {
      return 0;
    }
  });

  const [level, setLevel] = useState<number>(() => {
    try {
      const savedGame = localStorage.getItem("glowy-game");
      if (!savedGame) return 1;

      const parsed = JSON.parse(savedGame) as {
        level?: number;
      };

      return typeof parsed.level === "number" ? parsed.level : 1;
    } catch {
      return 1;
    }
  });

  const [inventory, setInventory] = useState<number[]>(() => {
    try {
      const savedGame = localStorage.getItem("glowy-game");
      if (!savedGame) return [];

      const parsed = JSON.parse(savedGame) as {
        inventory?: number[];
      };

      return Array.isArray(parsed.inventory) ? parsed.inventory : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "glowy-game",
      JSON.stringify({
        coins,
        xp,
        level,
        inventory,
      })
    );
  }, [coins, xp, level, inventory]);

  return (
    <GameContext.Provider
      value={{
        coins,
        setCoins,
        xp,
        setXp,
        level,
        setLevel,
        inventory,
        setInventory,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);

  if (!context) {
    throw new Error("useGame must be used inside GameProvider");
  }

  return context;
}