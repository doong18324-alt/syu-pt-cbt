// 물리치료사 연습 문항. 국시원 공개 기출에서 출제 개념만 확인해 새로 쓴 문항이며 기출 원문은 담지 않습니다.
// 형식: [과목id, 문제, [보기 5개], 정답번호(1~5), 해설]
import items from './pt-items.json'
import subjects from './pt-subjects.json'

export const KUKSIWON_URL = 'https://www.kuksiwon.or.kr/CollectOfQuestions/brd/m_116/list.do'

export const JOBS = [{ id: 'pt', name: '물리치료사', subjects, items }]

export const jobById = id => JOBS.find(j => j.id === id)
