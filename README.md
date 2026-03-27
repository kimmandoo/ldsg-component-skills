# LDSG Skills

LINE Design System for Global Family Service (LDSG) `Components` 문서를 로컬 skill과 reference corpus로 쓰기 위한 repo입니다.

## 포함된 skill

- `ldsg-components`  
  LDSG 컴포넌트를 **선택 / 구현 / 리뷰**할 때 쓰는 user-facing skill
- `ldsg-components-sync`  
  live LDSG 사이트에서 reference corpus를 **갱신 / 재생성 / 검증**할 때 쓰는 maintenance skill

`ldsg-components`는 웹 UI뿐 아니라 Android View/XML, Jetpack Compose, Flutter 구현/리뷰에도 사용할 수 있습니다. 다만 이는 LDSG 규칙을 네이티브 플랫폼으로 **번역해서 적용**하는 용도이지, Android/Flutter 전용 원문 문서를 제공한다는 뜻은 아닙니다.

## Quick Start

### 컴포넌트를 고르거나 리뷰할 때

```text
Use $ldsg-components to choose the right LDSG component for this settings screen.
```

```text
Use $ldsg-components to review this popup flow against LDSG rules.
```

```text
Use $ldsg-components to choose the right LDSG component and translate it into Jetpack Compose for this Android screen.
```

```text
Use $ldsg-components to review this Flutter bottom sheet implementation against LDSG behavior and states.
```

### live LDSG 문서를 다시 동기화할 때

```text
Use $ldsg-components-sync to refresh the local LDSG references from the live site.
```

또는 직접 실행할 수 있습니다.

```bash
node ./ldsg-components-sync/scripts/fetch-ldsg-components.mjs
```

## 추천 사용 흐름

### `ldsg-components`

1. **무슨 컴포넌트가 있는지 모르면**
   - `ldsg-components/references/inventory.md`
2. **비슷한 컴포넌트 중 하나를 골라야 하면**
   - `ldsg-components/references/decision-matrix.md`
3. **이미 타겟 컴포넌트를 알고 있으면**
   - 해당 component file을 직접 읽기
4. **용어가 헷갈리면**
   - `ldsg-components/references/glossary.md`
5. **예외 문맥이 있으면**
   - `ldsg-components/references/exceptions/*.md`

### Android / Compose / Flutter에서의 해석 원칙

- LDSG의 `Anatomy`, `States`, `Behavior`, `Usage`, `Design Specs`, `Do / Don't`를 우선 규칙으로 봅니다.
- Android/Flutter API는 구현 수단이지 원문 spec이 아닙니다.
- 웹 구조를 복제하기보다 LDSG 의도를 platform-native primitive로 번역합니다.
- iOS/Android 차이, mobile-only 제약, LIFF 같은 특수 맥락은 유지합니다.

## 현재 corpus 범위

현재 generated corpus는 live LDSG `Components` overview 기준으로 다음 범위를 다룹니다.

- Total components: `34`
- Families:
  - `buttons`: 3
  - `contents`: 5
  - `indicators`: 4
  - `inputs`: 9
  - `navigations`: 7
  - `overlays`: 6

대표적인 platform-sensitive reference:

- `contents/image-grid.md`: mobile-only
- `navigations/footer.md`: mobile-only
- `navigations/top-navigation.md`: iOS/Android 차이 + LIFF 맥락
- `contents/video-player.md`: OS/device-specific playback notes
- `overlays/bottom-sheet.md`: dismissal / keyboard / safe area / scroll behavior

## 더 자세한 문서

- **Maintainer guide:** [`MAINTAINER.md`](./MAINTAINER.md)
- `ldsg-components` skill 본문: [`ldsg-components/SKILL.md`](./ldsg-components/SKILL.md)
- `ldsg-components-sync` skill 본문: [`ldsg-components-sync/SKILL.md`](./ldsg-components-sync/SKILL.md)

## Runtime

- 권장: Node.js 18+
- 현재 워크스페이스 검증 런타임: Node.js 24

## Notes

- generated markdown는 live LDSG HTML을 단순화한 결과이므로 원문과 100% 동일하지 않을 수 있습니다.
- critical detail이 애매하면 generated markdown의 `Source` URL을 따라 live LDSG 페이지를 다시 확인하는 것이 가장 안전합니다.
