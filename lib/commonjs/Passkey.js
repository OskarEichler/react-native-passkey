"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Passkey = void 0;
var _PasskeyError = require("./PasskeyError");
var _reactNative = require("react-native");
var _PasskeyRequest = require("./PasskeyRequest");
var _NativePasskey = require("./NativePasskey");
class Passkey {
  /**
   * Creates a new Passkey
   *
   * @param request The FIDO2 Attestation Request in JSON format
   * @param options An object containing options for the registration process
   * @returns The FIDO2 Attestation Result in JSON format
   * @throws
   */
  static async create(request) {
    if (!Passkey.isSupported()) {
      throw _PasskeyError.NotSupportedError;
    }
    try {
      const response = await _NativePasskey.NativePasskey.create((0, _PasskeyRequest.stringifyPasskeyRequest)(request, _reactNative.Platform.OS), false,
      // forcePlatformKey
      false // forceSecurityKey
      );
      if (typeof response === 'string') {
        return JSON.parse(response);
      }
      return response;
    } catch (error) {
      throw (0, _PasskeyError.handleNativeError)(error);
    }
  }

  /**
   * Creates a new Passkey
   * Forces the usage of a platform authenticator on iOS
   *
   * @param request The FIDO2 Attestation Request in JSON format
   * @param options An object containing options for the registration process
   * @returns The FIDO2 Attestation Result in JSON format
   * @throws
   */
  static async createPlatformKey(request) {
    if (!Passkey.isSupported()) {
      throw _PasskeyError.NotSupportedError;
    }
    try {
      const response = await _NativePasskey.NativePasskey.create((0, _PasskeyRequest.stringifyPasskeyRequest)(request, _reactNative.Platform.OS), true,
      // forcePlatformKey
      false // forceSecurityKey
      );
      if (typeof response === 'string') {
        return JSON.parse(response);
      }
      return response;
    } catch (error) {
      throw (0, _PasskeyError.handleNativeError)(error);
    }
  }

  /**
   * Creates a new Passkey
   * Forces the usage of a security authenticator on iOS
   *
   * @param request The FIDO2 Attestation Request in JSON format
   * @param options An object containing options for the registration process
   * @returns The FIDO2 Attestation Result in JSON format
   * @throws
   */
  static async createSecurityKey(request) {
    if (!Passkey.isSupported()) {
      throw _PasskeyError.NotSupportedError;
    }
    try {
      const response = await _NativePasskey.NativePasskey.create((0, _PasskeyRequest.stringifyPasskeyRequest)(request, _reactNative.Platform.OS), false,
      // forcePlatformKey
      true // forceSecurityKey
      );
      if (typeof response === 'string') {
        return JSON.parse(response);
      }
      return response;
    } catch (error) {
      throw (0, _PasskeyError.handleNativeError)(error);
    }
  }

  /**
   * Authenticates using an existing Passkey
   *
   * @param request The FIDO2 Assertion Request in JSON format
   * @param options An object containing options for the authentication process
   * @returns The FIDO2 Assertion Result in JSON format
   * @throws
   */
  static async get(request) {
    if (!Passkey.isSupported()) {
      throw _PasskeyError.NotSupportedError;
    }
    try {
      const response = await _NativePasskey.NativePasskey.get((0, _PasskeyRequest.stringifyPasskeyRequest)(request, _reactNative.Platform.OS), false,
      // forcePlatformKey
      false,
      // forceSecurityKey
      false // preferImmediatelyAvailable
      );
      if (typeof response === 'string') {
        return JSON.parse(response);
      }
      return response;
    } catch (error) {
      throw (0, _PasskeyError.handleNativeError)(error);
    }
  }

  /**
   * Authenticates using an existing Passkey, but only if a credential is
   * immediately available on the device. On iOS 16+ this uses
   * `ASAuthorizationController.preferImmediatelyAvailableCredentials` and on
   * Android the `preferImmediatelyAvailableCredentials` flag of
   * `GetCredentialRequest`. When no credential is available the request fails
   * silently (no modal) with a `NoCredentials` error, making this suitable for
   * silent / opportunistic checks.
   *
   * @param request The FIDO2 Assertion Request in JSON format
   * @returns The FIDO2 Assertion Result in JSON format
   * @throws
   */
  static async getImmediate(request) {
    if (!Passkey.isSupported()) {
      throw _PasskeyError.NotSupportedError;
    }
    try {
      const response = await _NativePasskey.NativePasskey.get((0, _PasskeyRequest.stringifyPasskeyRequest)(request, _reactNative.Platform.OS), true,
      // forcePlatformKey (immediate is platform-only)
      false,
      // forceSecurityKey
      true // preferImmediatelyAvailable
      );
      if (typeof response === 'string') {
        return JSON.parse(response);
      }
      return response;
    } catch (error) {
      throw (0, _PasskeyError.handleNativeError)(error);
    }
  }

  /**
   * Authenticates using an existing Passkey
   * Forces the usage of a platform authenticator on iOS
   *
   * @param request The FIDO2 Assertion Request in JSON format
   * @param options An object containing options for the authentication process
   * @returns The FIDO2 Assertion Result in JSON format
   * @throws
   */
  static async getPlatformKey(request) {
    if (!Passkey.isSupported()) {
      throw _PasskeyError.NotSupportedError;
    }
    try {
      const response = await _NativePasskey.NativePasskey.get((0, _PasskeyRequest.stringifyPasskeyRequest)(request, _reactNative.Platform.OS), true,
      // forcePlatformKey
      false,
      // forceSecurityKey
      false // preferImmediatelyAvailable
      );
      if (typeof response === 'string') {
        return JSON.parse(response);
      }
      return response;
    } catch (error) {
      throw (0, _PasskeyError.handleNativeError)(error);
    }
  }

  /**
   * Authenticates using an existing Passkey
   * Forces the usage of a security authenticator on iOS
   *
   * @param request The FIDO2 Assertion Request in JSON format
   * @param options An object containing options for the authentication process
   * @returns The FIDO2 Assertion Result in JSON format
   * @throws
   */
  static async getSecurityKey(request) {
    if (!Passkey.isSupported()) {
      throw _PasskeyError.NotSupportedError;
    }
    try {
      const response = await _NativePasskey.NativePasskey.get((0, _PasskeyRequest.stringifyPasskeyRequest)(request, _reactNative.Platform.OS), false,
      // forcePlatformKey
      true,
      // forceSecurityKey
      false // preferImmediatelyAvailable
      );
      if (typeof response === 'string') {
        return JSON.parse(response);
      }
      return response;
    } catch (error) {
      throw (0, _PasskeyError.handleNativeError)(error);
    }
  }

  /**
   * Reports a credential the relying party no longer recognizes so OS credential
   * managers can remove / hide it (WebAuthn Signal API).
   *
   * Use this when **unauthenticated** (e.g. after a failed sign-in): it takes a
   * single credential id and no user handle, so it reveals nothing about the user.
   * For the authenticated full-set reconcile, use `signalAllAcceptedCredentials`
   * instead.
   *
   * This is best-effort and resolves once the request is accepted. It no-ops on OS
   * versions without Signal API support (iOS < 26).
   *
   * @param request The relying party id and the base64URL encoded credential id
   * @returns A Promise that resolves once the signal has been delivered
   * @throws
   */
  static async signalUnknownCredential(request) {
    return _NativePasskey.NativePasskey.signalUnknownCredential(request.rpId, request.credentialId);
  }

  /**
   * Reports the complete set of credential ids the relying party still accepts for
   * a given user (WebAuthn Signal API). OS credential managers remove / hide any
   * stored credentials not in the list (reversible — re-add an id to restore; an
   * empty list hides all).
   *
   * Use this when **authenticated** (after login, or after adding / deleting a
   * passkey): it needs the user handle and the full accepted set, so it
   * authoritatively prunes. For a single credential when unauthenticated, use
   * `signalUnknownCredential` instead.
   *
   * This is best-effort and resolves once the request is accepted. It no-ops on OS
   * versions without Signal API support (iOS < 26).
   *
   * @param request The relying party id, the base64URL encoded user handle and the
   * base64URL encoded credential ids still accepted by the server
   * @returns A Promise that resolves once the signal has been delivered
   * @throws
   */
  static async signalAllAcceptedCredentials(request) {
    return _NativePasskey.NativePasskey.signalAllAcceptedCredentials(request.rpId, request.userId, JSON.stringify(request.allAcceptedCredentialIds));
  }

  /**
   * Checks if Passkeys are supported on the current device
   *
   * @returns A boolean indicating whether Passkeys are supported
   */
  static isSupported() {
    if (_reactNative.Platform.OS === 'android') {
      return _reactNative.Platform.Version >= 28;
    }
    if (_reactNative.Platform.OS === 'ios') {
      return parseInt(_reactNative.Platform.Version, 10) >= 15;
    }
    return false;
  }
}
exports.Passkey = Passkey;
//# sourceMappingURL=Passkey.js.map