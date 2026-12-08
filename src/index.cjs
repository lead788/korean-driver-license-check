'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestDrivingLicense: { path: "/rest/req_driving_license", method: "POST" },
	getDrivingLicense: { path: "/rest/get_driving_license", method: "POST" },
	requestLicenseBundle: { path: "/rest/req_license_bundle", method: "POST" },
	getLicenseBundle: { path: "/rest/get_license_bundle", method: "POST" },
	requestAccidentFree7y: { path: "/rest/req_accident_free_7y", method: "POST" },
	getAccidentFree7y: { path: "/rest/get_accident_free_7y", method: "POST" },
	requestPolicePenalty: { path: "/rest/req_police_penalty", method: "POST" },
	getPolicePenalty: { path: "/rest/get_police_penalty", method: "POST" },
	requestDriverCareerCert: { path: "/rest/req_driver_career_cert", method: "POST" },
	getDriverCareerCert: { path: "/rest/get_driver_career_cert", method: "POST" },
	requestPkgTrafficAccidentCheck: { path: "/rest/req_pkg_traffic_accident_check", method: "POST" },
	getPkgTrafficAccidentCheck: { path: "/rest/get_pkg_traffic_accident_check", method: "POST" },
	requestPkgRentalEligibilityCheck: { path: "/rest/req_pkg_rental_eligibility_check", method: "POST" },
	getPkgRentalEligibilityCheck: { path: "/rest/get_pkg_rental_eligibility_check", method: "POST" },
};

/** 운전면허 조회 요청 */
function requestDrivingLicense(input, options) {
	return request(OPS.requestDrivingLicense, input, options);
}

/** 운전면허 결과 조회 */
function getDrivingLicense(input, options) {
	return request(OPS.getDrivingLicense, input, options);
}

/** 운전·차량 행정 통합 조회 요청 */
function requestLicenseBundle(input, options) {
	return request(OPS.requestLicenseBundle, input, options);
}

/** 운전·차량 행정 통합 결과 조회 */
function getLicenseBundle(input, options) {
	return request(OPS.getLicenseBundle, input, options);
}

/** 7년 무사고 조회 요청 */
function requestAccidentFree7y(input, options) {
	return request(OPS.requestAccidentFree7y, input, options);
}

/** 7년 무사고 결과 조회 */
function getAccidentFree7y(input, options) {
	return request(OPS.getAccidentFree7y, input, options);
}

/** 기납 과태료·범칙금 조회 요청 */
function requestPolicePenalty(input, options) {
	return request(OPS.requestPolicePenalty, input, options);
}

/** 기납 과태료·범칙금 결과 조회 */
function getPolicePenalty(input, options) {
	return request(OPS.getPolicePenalty, input, options);
}

/** 운전경력증명서 조회 요청 */
function requestDriverCareerCert(input, options) {
	return request(OPS.requestDriverCareerCert, input, options);
}

/** 운전경력증명서 결과 조회 */
function getDriverCareerCert(input, options) {
	return request(OPS.getDriverCareerCert, input, options);
}

/** 교통사고 처리 패키지 조회 요청 */
function requestPkgTrafficAccidentCheck(input, options) {
	return request(OPS.requestPkgTrafficAccidentCheck, input, options);
}

/** 교통사고 처리 패키지 결과 조회 */
function getPkgTrafficAccidentCheck(input, options) {
	return request(OPS.getPkgTrafficAccidentCheck, input, options);
}

/** 대여 자격 확인 패키지 조회 요청 */
function requestPkgRentalEligibilityCheck(input, options) {
	return request(OPS.requestPkgRentalEligibilityCheck, input, options);
}

/** 대여 자격 확인 패키지 결과 조회 */
function getPkgRentalEligibilityCheck(input, options) {
	return request(OPS.getPkgRentalEligibilityCheck, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForDrivingLicense(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getDrivingLicense({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForLicenseBundle(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getLicenseBundle({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForAccidentFree7y(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getAccidentFree7y({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForPolicePenalty(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getPolicePenalty({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForDriverCareerCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getDriverCareerCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForPkgTrafficAccidentCheck(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getPkgTrafficAccidentCheck({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForPkgRentalEligibilityCheck(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getPkgRentalEligibilityCheck({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestDrivingLicense: bind(requestDrivingLicense),
		getDrivingLicense: bind(getDrivingLicense),
		requestLicenseBundle: bind(requestLicenseBundle),
		getLicenseBundle: bind(getLicenseBundle),
		requestAccidentFree7y: bind(requestAccidentFree7y),
		getAccidentFree7y: bind(getAccidentFree7y),
		requestPolicePenalty: bind(requestPolicePenalty),
		getPolicePenalty: bind(getPolicePenalty),
		requestDriverCareerCert: bind(requestDriverCareerCert),
		getDriverCareerCert: bind(getDriverCareerCert),
		requestPkgTrafficAccidentCheck: bind(requestPkgTrafficAccidentCheck),
		getPkgTrafficAccidentCheck: bind(getPkgTrafficAccidentCheck),
		requestPkgRentalEligibilityCheck: bind(requestPkgRentalEligibilityCheck),
		getPkgRentalEligibilityCheck: bind(getPkgRentalEligibilityCheck),
		waitForDrivingLicense: function (id, options) { return waitForDrivingLicense(id, Object.assign({}, base, options)); },
		waitForLicenseBundle: function (id, options) { return waitForLicenseBundle(id, Object.assign({}, base, options)); },
		waitForAccidentFree7y: function (id, options) { return waitForAccidentFree7y(id, Object.assign({}, base, options)); },
		waitForPolicePenalty: function (id, options) { return waitForPolicePenalty(id, Object.assign({}, base, options)); },
		waitForDriverCareerCert: function (id, options) { return waitForDriverCareerCert(id, Object.assign({}, base, options)); },
		waitForPkgTrafficAccidentCheck: function (id, options) { return waitForPkgTrafficAccidentCheck(id, Object.assign({}, base, options)); },
		waitForPkgRentalEligibilityCheck: function (id, options) { return waitForPkgRentalEligibilityCheck(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestDrivingLicense;
module.exports.default = requestDrivingLicense;
Object.assign(module.exports, { requestDrivingLicense, getDrivingLicense, requestLicenseBundle, getLicenseBundle, requestAccidentFree7y, getAccidentFree7y, requestPolicePenalty, getPolicePenalty, requestDriverCareerCert, getDriverCareerCert, requestPkgTrafficAccidentCheck, getPkgTrafficAccidentCheck, requestPkgRentalEligibilityCheck, getPkgRentalEligibilityCheck, waitForDrivingLicense, waitForLicenseBundle, waitForAccidentFree7y, waitForPolicePenalty, waitForDriverCareerCert, waitForPkgTrafficAccidentCheck, waitForPkgRentalEligibilityCheck, createClient, ApickError });
