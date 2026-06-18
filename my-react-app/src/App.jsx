import React from 'react';

// 1. 作品集清單 (My Projects)
const myProjects = [
  { id: 1, icon: "📝", title: "WordPulse", desc: "智慧單字記憶與測驗應用程式。" },
  { id: 2, icon: "🌤️", title: "Weather App", desc: "即時天氣資訊查詢與直覺式氣象預報網頁。" },
  { id: 3, icon: "💣", title: "MineSweeper", desc: "經典踩地雷遊戲，具備流暢的邏輯處理。" },
  { id: 4, icon: "🧩", title: "Water Puzzle", desc: "倒水解謎遊戲，挑戰邏輯思維與排序演算法。" }
];

// 2. 個人興趣與愛好清單 (My Hobbies)
const myHobbies = [
  { id: 1, icon: "🧳", title: "旅遊與體驗", desc: "熱衷於探索未知的地方，體驗在地文化與欣賞各地風景。" },
  { id: 2, icon: "🧩", title: "邏輯解謎", desc: "喜歡挑戰各類演算法與數學邏輯思維的益智遊戲。" },
  { id: 3, icon: "🎧", title: "聆聽音樂", desc: "放鬆身心、緩解壓力，並在寫程式時尋找更多靈感。" },
  { id: 4, icon: "🌍", title: "外語學習", desc: "探索新語言以充實自我，擴展視野並與世界接軌。" }
];

function App() {
  return (
    <div style={{
      fontFamily: "'PingFang TC', 'Microsoft JhengHei', sans-serif",
      backgroundColor: "#fcf9ec", // 柔和的奶黃色背景
      minHeight: "100vh",
      padding: "40px 20px",
      boxSizing: "border-box",
      color: "#2c3e50",
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }}>
      
      {/* 區塊 1: 個人精選主視覺 (Header) */}
      <div style={{
        backgroundColor: "#ffffff",
        maxWidth: "750px",
        width: "100%",
        padding: "35px 30px",
        borderRadius: "28px", // 圓潤邊角設計
        boxShadow: "0 10px 25px rgba(220, 210, 180, 0.3)", // 輕柔陰影，無粗黑邊框
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: "30px",
        flexWrap: "wrap",
        marginBottom: "25px"
      }}>
        {/* 個人頭像區塊 */}
        <div style={{
          width: "130px",
          height: "130px",
          borderRadius: "24px",
          overflow: "hidden",
          backgroundColor: "#f7f7f7",
          boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
        }}>
          <img 
            src="/avatar.jpg" 
            alt="黃詩玥" 
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            onError={(e) => { e.target.src = "https://api.dicebear.com/7.x/adventurer/svg?seed=shiyue" }} 
          />
        </div>

        {/* 歡迎詞與姓名 */}
        <div style={{ flex: 1, minWidth: "250px" }}>
          <div style={{
            display: "inline-block",
            backgroundColor: "#ebf5ff",
            color: "#2563eb",
            padding: "5px 14px",
            borderRadius: "12px",
            fontSize: "13px",
            fontWeight: "800",
            marginBottom: "10px"
          }}>
            👋 HELLO, WORLD!
          </div>
          <h1 style={{ fontSize: "28px", fontWeight: "900", margin: "0 0 8px 0", color: "#1e293b" }}>
            我是 <span style={{ color: "#34d399" }}>黃詩玥</span>
          </h1>
          <p style={{ fontSize: "15px", fontWeight: "600", color: "#64748b", lineHeight: "1.5", margin: 0 }}>
            專注於前端網頁開發，熱衷於打造優質的使用者介面與視覺體驗。
          </p>
        </div>
      </div>

      {/* 區塊 2: 修課與學籍資訊 */}
      <div style={{
        backgroundColor: "#ffffff",
        maxWidth: "750px",
        width: "100%",
        padding: "25px 30px",
        borderRadius: "24px",
        boxShadow: "0 10px 25px rgba(220, 210, 180, 0.3)",
        marginBottom: "25px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "15px"
      }}>
        <div>
          <h2 style={{ fontSize: "18px", fontWeight: "800", margin: "0 0 5px 0", color: "#1e293b" }}>🎓 修課與學籍資訊</h2>
          <p style={{ fontSize: "14px", fontWeight: "600", color: "#64748b", margin: 0 }}>
            當前修讀課程：<span style={{ color: "#2563eb", fontWeight: "700" }}>JavaScript 程式設計</span>
          </p>
        </div>
        <div style={{
          backgroundColor: "#fef9c3", 
          padding: "10px 20px",
          borderRadius: "16px",
          fontWeight: "800",
          fontSize: "15px",
          color: "#854d0e"
        }}>
          學號: 5b2g0901
        </div>
      </div>

      {/* 區塊 3: 網頁作品展示 */}
      <div style={{
        backgroundColor: "#ffffff",
        maxWidth: "750px",
        width: "100%",
        padding: "25px 30px",
        borderRadius: "24px",
        boxShadow: "0 10px 25px rgba(220, 210, 180, 0.3)",
        marginBottom: "25px"
      }}>
        <h2 style={{ fontSize: "18px", fontWeight: "800", margin: "0 0 20px 0", color: "#1e293b" }}>🌐 個人作品網頁</h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "15px"
        }}>
          {myProjects.map((project) => (
            <div key={project.id} style={{
              backgroundColor: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "18px",
              padding: "15px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px"
            }}>
              <span style={{ fontSize: "28px" }}>{project.icon}</span>
              <h3 style={{ fontSize: "14px", fontWeight: "800", margin: 0, color: "#1e293b" }}>{project.title}</h3>
              <p style={{ fontSize: "11px", fontWeight: "500", color: "#64748b", margin: 0, lineHeight: "1.3" }}>{project.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 區塊 4: 興趣與愛好 */}
      <div style={{
        backgroundColor: "#ffffff",
        maxWidth: "750px",
        width: "100%",
        padding: "30px",
        borderRadius: "24px",
        boxShadow: "0 10px 25px rgba(220, 210, 180, 0.3)",
        marginBottom: "40px"
      }}>
        <h2 style={{ fontSize: "18px", fontWeight: "800", margin: "0 0 20px 0", color: "#1e293b", textAlign: "center" }}>
          ❤️ 個人興趣與愛好
        </h2>
        
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px"
        }}>
          {myHobbies.map((hobby) => (
            <div key={hobby.id} style={{
              padding: "20px",
              backgroundColor: "#fefce8", 
              borderRadius: "20px",
              display: "flex",
              gap: "15px",
              alignItems: "flex-start"
            }}>
              <div style={{
                fontSize: "24px",
                backgroundColor: "#ffffff",
                padding: "8px",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.02)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>{hobby.icon}</div>
              <div>
                <h3 style={{ fontSize: "15px", fontWeight: "800", margin: "0 0 4px 0", color: "#1e293b" }}>
                  {hobby.title}
                </h3>
                <p style={{ fontSize: "13px", fontWeight: "600", color: "#64748b", margin: 0, lineHeight: "1.4" }}>
                  {hobby.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 頁尾資訊 (Footer) */}
      <footer style={{ 
        textAlign: "center", 
        color: "#a3a3a3", 
        fontWeight: "600", 
        fontSize: "13px",
        marginTop: "auto",
        padding: "10px 0"
      }}>
        <p>© 2026 Created by 5b2g0901.</p>
      </footer>

    </div>
  );
}

export default App;