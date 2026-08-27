"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.AuthenticatorTransport = void 0;
/**
 * The FIDO2 Attestation Request
 * https://www.w3.org/TR/webauthn-3/#dictionary-makecredentialoptions
 */
/**
 * The FIDO2 Attestation Result
 * https://www.w3.org/TR/webauthn-3/#iface-pkcredential
 */
/**
 * The FIDO2 Assertion Request
 * https://www.w3.org/TR/webauthn-3/#dictionary-assertion-options
 */
/**
 * The FIDO2 Assertion Result
 * https://www.w3.org/TR/webauthn-3/#iface-pkcredential
 */
/**
 * The Signal API request reporting a credential the relying party no longer recognizes
 * https://www.w3.org/TR/webauthn-3/#sctn-signalUnknownCredential
 */
/**
 * The Signal API request reporting the complete set of credential ids the relying party
 * still accepts for a given user
 * https://www.w3.org/TR/webauthn-3/#sctn-signalAllAcceptedCredentials
 */
// https://www.w3.org/TR/webauthn-3/#dictionary-credential-descriptor
let AuthenticatorTransport = exports.AuthenticatorTransport = /*#__PURE__*/function (AuthenticatorTransport) {
  AuthenticatorTransport["usb"] = "usb";
  AuthenticatorTransport["nfc"] = "nfc";
  AuthenticatorTransport["ble"] = "ble";
  AuthenticatorTransport["smartCard"] = "smart-card";
  AuthenticatorTransport["hybrid"] = "hybrid";
  AuthenticatorTransport["internal"] = "internal";
  return AuthenticatorTransport;
}({});
/**
 * https://www.w3.org/TR/webauthn-3/#prf-extension
 */
//# sourceMappingURL=PasskeyTypes.js.map