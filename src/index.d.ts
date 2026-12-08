export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestDrivingLicenseInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
}
/** 운전면허 조회 요청 */
export function requestDrivingLicense(input: RequestDrivingLicenseInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetDrivingLicenseInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 운전면허 결과 조회 */
export function getDrivingLicense(input: GetDrivingLicenseInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestLicenseBundleInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
}
/** 운전·차량 행정 통합 조회 요청 */
export function requestLicenseBundle(input: RequestLicenseBundleInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetLicenseBundleInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 운전·차량 행정 통합 결과 조회 */
export function getLicenseBundle(input: GetLicenseBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestAccidentFree7yInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
}
/** 7년 무사고 조회 요청 */
export function requestAccidentFree7y(input: RequestAccidentFree7yInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetAccidentFree7yInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 7년 무사고 결과 조회 */
export function getAccidentFree7y(input: GetAccidentFree7yInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestPolicePenaltyInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
}
/** 기납 과태료·범칙금 조회 요청 */
export function requestPolicePenalty(input: RequestPolicePenaltyInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetPolicePenaltyInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 기납 과태료·범칙금 결과 조회 */
export function getPolicePenalty(input: GetPolicePenaltyInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestDriverCareerCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 운전면허번호 12자리. 예: 111465276810 */
	licenseNo: string;
	/** 발급 사유. 신청서의 '용도' 칸에 들어간다. 생략하면 '기타' */
	reason?: string;
}
/** 운전경력증명서 조회 요청 */
export function requestDriverCareerCert(input: RequestDriverCareerCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetDriverCareerCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 운전경력증명서 결과 조회 */
export function getDriverCareerCert(input: GetDriverCareerCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestPkgTrafficAccidentCheckInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 */
	rrn: string;
	/** 자동차 등록번호. 예: 12가1234 */
	carNumber: string;
	/** 차량 소유자명. 법인차는 법인명(예: 주식회사 에이픽)을 씁니다. (주)·주식회사·띄어쓰기 표기가 달라도 자동으로 변형해 대조합니다. 소유자 주민(법인)등록번호는 입력하지 않습니다. */
	ownerName: string;
	/** 응답 형식. j on=등록원부를 파싱한 차량정보(기본)·pdf=원본 PDF(ba e64)·both=둘 다 */
	format?: string;
	/** 소유자 주민등록번호 공개 여부. 공개·비공개·비공개(주민번호)·비공개(사용본거지). 기본 비공개(주민번호) */
	privacy?: string;
	/** 자동차 등록내역 표시. 전체 내역 또는 최종 내역. 기본 전체 내역 */
	scope?: string;
	/** 사용본거지 법정동코드. 생략 가능 */
	admdstCd?: string;
	/** 운전면허번호 12자리. 예: 111465276810 */
	licenseNo: string;
	/** 발급 사유. 신청서의 '용도' 칸에 들어간다. 생략하면 '기타' */
	reason?: string;
}
/** 교통사고 처리 패키지 조회 요청 */
export function requestPkgTrafficAccidentCheck(input: RequestPkgTrafficAccidentCheckInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetPkgTrafficAccidentCheckInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 교통사고 처리 패키지 결과 조회 */
export function getPkgTrafficAccidentCheck(input: GetPkgTrafficAccidentCheckInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestPkgRentalEligibilityCheckInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 */
	rrn: string;
}
/** 대여 자격 확인 패키지 조회 요청 */
export function requestPkgRentalEligibilityCheck(input: RequestPkgRentalEligibilityCheckInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetPkgRentalEligibilityCheckInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 대여 자격 확인 패키지 결과 조회 */
export function getPkgRentalEligibilityCheck(input: GetPkgRentalEligibilityCheckInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForDrivingLicense(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForLicenseBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForAccidentFree7y(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForPolicePenalty(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForDriverCareerCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForPkgTrafficAccidentCheck(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForPkgRentalEligibilityCheck(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestDrivingLicense(input: RequestDrivingLicenseInput, options?: ApickOptions): Promise<ApickResponse>;
	getDrivingLicense(input: GetDrivingLicenseInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestLicenseBundle(input: RequestLicenseBundleInput, options?: ApickOptions): Promise<ApickResponse>;
	getLicenseBundle(input: GetLicenseBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestAccidentFree7y(input: RequestAccidentFree7yInput, options?: ApickOptions): Promise<ApickResponse>;
	getAccidentFree7y(input: GetAccidentFree7yInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestPolicePenalty(input: RequestPolicePenaltyInput, options?: ApickOptions): Promise<ApickResponse>;
	getPolicePenalty(input: GetPolicePenaltyInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestDriverCareerCert(input: RequestDriverCareerCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getDriverCareerCert(input: GetDriverCareerCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestPkgTrafficAccidentCheck(input: RequestPkgTrafficAccidentCheckInput, options?: ApickOptions): Promise<ApickResponse>;
	getPkgTrafficAccidentCheck(input: GetPkgTrafficAccidentCheckInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestPkgRentalEligibilityCheck(input: RequestPkgRentalEligibilityCheckInput, options?: ApickOptions): Promise<ApickResponse>;
	getPkgRentalEligibilityCheck(input: GetPkgRentalEligibilityCheckInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForDrivingLicense(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForLicenseBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForAccidentFree7y(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForPolicePenalty(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForDriverCareerCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForPkgTrafficAccidentCheck(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForPkgRentalEligibilityCheck(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestDrivingLicense;
export default main;
