
export const getDrinkByTemp = (temp) => {
    if (temp >= 28) return '🧊 얼음 가득~ 시원한 아이스 아메리카노, 수박주스'
    if (temp >= 23) return '🥤 시원한 아이스티, 에이드 한 잔'
    if (temp >= 17) return '☕ 산뜻한 미지근한 라떼, 밀크티'
    if (temp >= 12) return '🍵 따뜻한 아메리카노, 유자차'
    if (temp >= 5) return '🍠 따끈한 호빵, 코코아 한 잔'
    return '🍲 뜨끈한 국물 요리, 군고구마 필수!'
}