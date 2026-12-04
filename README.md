# 국산 엔진 결(Gyeol) 웹 3D 관제 데모

브라우저에서 바로 움직여 보는 3D 관제 화면 15종입니다. 화면의 값·이름은 모두 시연용 가상 자료입니다.

| 데모 | 파일 |
|---|---|
| 로봇 관제 (운영·진단 보기) | [demo/robot-fleet.html](demo/robot-fleet.html) |
| 국회의사당 통합 관제 월보드 | [demo/wallboard.html](demo/wallboard.html) |
| 국회의사당 장비 2,000개 관제 월보드 | [demo/wallboard2.html](demo/wallboard2.html) |
| 제철 공장 생산·안전 관제 | [demo/factory-ops.html](demo/factory-ops.html) |
| 도시 고가도로 교통 관제 | [demo/city-highway.html](demo/city-highway.html) |
| 위성 지상국 안테나 관제 | [demo/antenna-ops.html](demo/antenna-ops.html) |
| 6축 기계팔 | [demo/robot3d.html](demo/robot3d.html) |
| 건물 에너지 관제 (BEMS) | [demo/sample-bems.html](demo/sample-bems.html) |
| 전산실 랙 관제 | [demo/rack-ops.html](demo/rack-ops.html) |
| 전산실 온도 관제 | [demo/sample-dcim.html](demo/sample-dcim.html) |
| 스마트 시티 에너지 관제 (여의도·국회의사당) | [demo/sample-city.html](demo/sample-city.html) |
| 변전소 단선 결선도 | [demo/substation.html](demo/substation.html) |
| 구리 광산 선광 운영판 | [demo/mine-ops.html](demo/mine-ops.html) |
| 이족 보행 로봇 관제 | [demo/biped-ops.html](demo/biped-ops.html) |
| 로봇 관제 (운영 보기 2D·3D 전환) | [demo/robot-fleet-3d.html](demo/robot-fleet-3d.html) |

## 보는 법

- GitHub Pages: 저장소 Settings → Pages → Source 를 **GitHub Actions** 로 두면 `main` 에 올릴 때마다 자동 배포됩니다.
- 내 PC: 이 폴더에서 `npx serve .` (또는 아무 정적 웹 서버) 후 `index.html`. 파일을 직접 여는 방식(file://)은 모듈 읽기가 막혀 동작하지 않습니다.

## CI/CD (.github/workflows/pages.yml)

1. 점검: `node tools/check.mjs` — HTML 이 가리키는 파일이 모두 있는지, 외부 모델 폴더에 출처 파일이 있는지
2. 배포: 점검을 통과하면 GitHub Pages 로 올림

## 라이선스

- 결 엔진(`src/`): 오픈소스가 아닙니다. 압축본만 공개하며 모든 권리를 가집니다. 데모 보기 외 사용·복제·수정·배포는 허락이 필요합니다.
- 외부 라이브러리·모델: [NOTICE.md](NOTICE.md)

이 폴더는 원본 저장소의 `tools/make-github.mjs` 로 만들어집니다. 여기서 직접 고치지 말고 원본에서 다시 만드세요.
