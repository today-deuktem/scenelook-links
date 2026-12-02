# SceneLook Studio — 룩북 링크 페이지

`@scenelook.studio` (키·체형별 AI 가상 모델 데일리 룩북 & OOTD 코디) 링크인바이오.

- 라이브: https://today-deuktem.github.io/scenelook-links/
- 데이터: https://today-deuktem.github.io/scenelook-links/looks.json · https://today-deuktem.github.io/scenelook-links/products.json

## 구조

```
index.html        # 컨셉 소개 + 첫 룩 준비 안내 + 룩 카드 영역(looks.json → products.json)
looks.json        # 가상피팅 룩 데이터 (자동 생성)
products.json     # 단품 상품 링크 데이터 (수동/보조)
assets/style.css
assets/app.js
assets/og-cover.png
assets/favicon.svg
assets/apple-touch-icon.png
```

## 데이터 갱신

`looks.json`의 `looks` 배열에 룩을 추가하고 `updated_at`을 갱신하면 페이지에 반영되고,
'첫 룩 준비 중' 안내는 자동으로 숨겨집니다. `looks`가 비면 페이지는 컨셉 소개와
인스타·스레드 팔로우 CTA만 보여줍니다(빈 점선 박스 없음).

## 고지

이 페이지의 링크는 무신사·지그재그·에이블리 제휴 활동의 일환으로, 구매 시 일정액의 수수료를 제공받습니다.
게시된 착장 이미지는 AI 가상 피팅으로 제작된 이미지이며 실제 착용감과 다를 수 있습니다.

## 규칙

- 제휴 상품 링크가 없을 때 가짜 상품·가짜 링크를 넣지 않습니다.
- 착장 이미지에는 `AI 생성` 배지를 답니다.
