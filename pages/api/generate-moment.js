export default function handler(req, res) {
  res.status(200).json({
    petName: "초코",
    aiMessage: "오늘 날씨 너무 좋다! 우리 같이 조금만 더 걸을까? 🐾",
    locationName: "서울 성수동",
    temperature: 21
  });
}