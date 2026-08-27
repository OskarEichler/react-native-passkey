import type { PasskeyCreateRequest, PasskeyGetRequest } from './PasskeyTypes';
type PasskeyRequest = PasskeyCreateRequest | PasskeyGetRequest;
export declare function stringifyPasskeyRequest(request: PasskeyRequest, platformOS: string): string;
export {};
//# sourceMappingURL=PasskeyRequest.d.ts.map