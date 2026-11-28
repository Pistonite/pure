/**
 * Make a {@link PromiseHandle} with the promise object separate from
 * its resolve and reject methods
 */
export const makePromise = <T>(): PromiseHandle<T> => {
    // oxlint-disable-next-line typescript/no-explicit-any
    let resolve: any;
    // oxlint-disable-next-line typescript/no-explicit-any
    let reject: any;
    const promise = new Promise<T>((res, rej) => {
        resolve = res;
        reject = rej;
    });
    return { promise, resolve, reject };
};

/**
 * A handle of the promise that breaks down the promise object
 * and its resolve and reject functions
 */
export interface PromiseHandle<T> {
    promise: Promise<T>;
    resolve: (value: T | PromiseLike<T>) => void;
    reject: (reason?: unknown) => void;
}

/** Shorthand for `Awaited<ReturnType<T>>` */
// oxlint-disable-next-line typescript/no-explicit-any
export type AwaitRet<T> = T extends (...args: any[]) => infer R ? Awaited<R> : never;

/** Type for any function */
// oxlint-disable-next-line typescript/no-explicit-any
export type AnyFn = (...args: any[]) => any;
