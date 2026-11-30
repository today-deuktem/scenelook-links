# SceneLook Studio — 룩북 링크 페이지

`@scenelook.studio` (AI 전속 모델 데일리 룩북 & OOTD 코디) 링크인바이오.

- 라이브: https://today-deuktem.github.io/scenelook-links/
- 데이터: https://today-deuktem.github.io/scenelook-links/looks.json · https://today-deuktem.github.io/scenelook-links/products.json

## 구조

```
index.html        # 룩 카드 렌더링 (looks.json → products.json 순으로 시도)
looks.json        # 가상피팅 룩 데이터 (자동 생성)
products.json     # 단품 상품 링크 데이터 (수동/보조)
assets/style.css
assets/app.js
```

## 데이터 갱신

`looks.json`의 `looks` 배열에 룩을 추가하고 `updated_at`을 갱신하면 페이지에 반영됩니다.
`looks`가 비어 있으면 `products.json`의 `items`를 사용하고, 둘 다 비어 있으면
"곧 데일리 OOTD 착장 링크가 업데이트됩니다." 안내가 표시됩니다.

## 고지

이 페이지는 쿠팡파트너스·제휴 마케팅 활동의 일환으로 이에 따른 일정액의 수수료를 제공받습니다.
게시된 착장 이미지는 AI 가상 피팅으로 제작되었습니다.
