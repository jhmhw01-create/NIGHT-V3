# 공개 전 검사

저장소를 새로 복제한 뒤 npm ci로 로컬 훅을 설치한다. 기존 훅이 있다면 덮어쓰지 않으므로 pre-commit과 pre-push에 .githooks의 동명 스크립트를 연결한다. pre-push에는 표준 입력도 전달한다.

git add 후 npm run privacy로 검사한다. 미디어 변경은 git diff --cached로 전체 목록을 확인하고 확대 이미지, 썸네일과 문서까지 직접 검수한다. 공개가 승인된 변경만 남긴 후 출력된 Candidate 값을 maintenance/approved-media.sha256에 한 줄로 기록하고 같이 스테이징해 다시 검사한다. 차단된 원본과 내부 자료는 저장소 밖에서 관리한다.

웹 업로드 및 API는 로컬 훅을 거치지 않는다. 공개 저장소에 직접 올리기 전에 별도 비공개 환경에서 검수한다. CI 검사는 이미 올라간 파일을 삭제하지 않는다.
