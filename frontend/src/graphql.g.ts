import { gql } from '@apollo/client';
import * as ApolloReactCommon from '@apollo/client/react';
import * as ApolloReactHooks from '@apollo/client/react';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type Camera = {
  id: Scalars['Int']['output'];
  supportedFormats: Array<SupportedFormat>;
};

export type Microphone = {
  name: Scalars['String']['output'];
};

export type Mutation = {
  setSelectedCamera: Scalars['Boolean']['output'];
  setSelectedMicrophone: Scalars['Boolean']['output'];
};


export type MutationSetSelectedCameraArgs = {
  format: Scalars['String']['input'];
  frameSize: Scalars['String']['input'];
  id: Scalars['Int']['input'];
};


export type MutationSetSelectedMicrophoneArgs = {
  name: Scalars['String']['input'];
};

export type Query = {
  audioPath: Scalars['String']['output'];
  cameras: Array<Camera>;
  microphones: Array<Microphone>;
  videoPath: Scalars['String']['output'];
};

export type SupportedFormat = {
  format: Scalars['String']['output'];
  frameSizes: Array<Scalars['String']['output']>;
};

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GetAllCamerasQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAllCamerasQuery = { cameras: Array<{ id: number, supportedFormats: Array<{ format: string, frameSizes: Array<string> }> }> };

export type GetVideoPathQueryVariables = Exact<{ [key: string]: never; }>;


export type GetVideoPathQuery = { videoPath: string };

export type SetSelectedCameraMutationVariables = Exact<{
  id: number;
  format: string;
  frameSize: string;
}>;


export type SetSelectedCameraMutation = { setSelectedCamera: boolean };

export type GetAllMicrophonesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAllMicrophonesQuery = { microphones: Array<{ name: string }> };

export type GetAudioPathQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAudioPathQuery = { audioPath: string };

export type SetSelectedMicrophoneMutationVariables = Exact<{
  name: string;
}>;


export type SetSelectedMicrophoneMutation = { setSelectedMicrophone: boolean };


export const GetAllCamerasDocument = gql`
    query GetAllCameras {
  cameras {
    id
    supportedFormats {
      format
      frameSizes
    }
  }
}
    `;
export function useGetAllCamerasQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<GetAllCamerasQuery, GetAllCamerasQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetAllCamerasQuery, GetAllCamerasQueryVariables>(GetAllCamerasDocument, options);
      }
export function useGetAllCamerasLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetAllCamerasQuery, GetAllCamerasQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetAllCamerasQuery, GetAllCamerasQueryVariables>(GetAllCamerasDocument, options);
        }
// @ts-ignore
export function useGetAllCamerasSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<GetAllCamerasQuery, GetAllCamerasQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetAllCamerasQuery, GetAllCamerasQueryVariables>;
// @ts-ignore
export function useGetAllCamerasSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetAllCamerasQuery, GetAllCamerasQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetAllCamerasQuery | undefined, GetAllCamerasQueryVariables>;
export function useGetAllCamerasSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetAllCamerasQuery, GetAllCamerasQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<GetAllCamerasQuery, GetAllCamerasQueryVariables>(GetAllCamerasDocument, options);
        }
export type GetAllCamerasQueryHookResult = ReturnType<typeof useGetAllCamerasQuery>;
export type GetAllCamerasLazyQueryHookResult = ReturnType<typeof useGetAllCamerasLazyQuery>;
export type GetAllCamerasSuspenseQueryHookResult = ReturnType<typeof useGetAllCamerasSuspenseQuery>;
export const GetVideoPathDocument = gql`
    query GetVideoPath {
  videoPath
}
    `;
export function useGetVideoPathQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<GetVideoPathQuery, GetVideoPathQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetVideoPathQuery, GetVideoPathQueryVariables>(GetVideoPathDocument, options);
      }
export function useGetVideoPathLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetVideoPathQuery, GetVideoPathQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetVideoPathQuery, GetVideoPathQueryVariables>(GetVideoPathDocument, options);
        }
// @ts-ignore
export function useGetVideoPathSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<GetVideoPathQuery, GetVideoPathQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetVideoPathQuery, GetVideoPathQueryVariables>;
// @ts-ignore
export function useGetVideoPathSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetVideoPathQuery, GetVideoPathQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetVideoPathQuery | undefined, GetVideoPathQueryVariables>;
export function useGetVideoPathSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetVideoPathQuery, GetVideoPathQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<GetVideoPathQuery, GetVideoPathQueryVariables>(GetVideoPathDocument, options);
        }
export type GetVideoPathQueryHookResult = ReturnType<typeof useGetVideoPathQuery>;
export type GetVideoPathLazyQueryHookResult = ReturnType<typeof useGetVideoPathLazyQuery>;
export type GetVideoPathSuspenseQueryHookResult = ReturnType<typeof useGetVideoPathSuspenseQuery>;
export const SetSelectedCameraDocument = gql`
    mutation SetSelectedCamera($id: Int!, $format: String!, $frameSize: String!) {
  setSelectedCamera(id: $id, format: $format, frameSize: $frameSize)
}
    `;
export function useSetSelectedCameraMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SetSelectedCameraMutation, SetSelectedCameraMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SetSelectedCameraMutation, SetSelectedCameraMutationVariables>(SetSelectedCameraDocument, options);
      }
export type SetSelectedCameraMutationHookResult = ReturnType<typeof useSetSelectedCameraMutation>;
export const GetAllMicrophonesDocument = gql`
    query GetAllMicrophones {
  microphones {
    name
  }
}
    `;
export function useGetAllMicrophonesQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<GetAllMicrophonesQuery, GetAllMicrophonesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetAllMicrophonesQuery, GetAllMicrophonesQueryVariables>(GetAllMicrophonesDocument, options);
      }
export function useGetAllMicrophonesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetAllMicrophonesQuery, GetAllMicrophonesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetAllMicrophonesQuery, GetAllMicrophonesQueryVariables>(GetAllMicrophonesDocument, options);
        }
// @ts-ignore
export function useGetAllMicrophonesSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<GetAllMicrophonesQuery, GetAllMicrophonesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetAllMicrophonesQuery, GetAllMicrophonesQueryVariables>;
// @ts-ignore
export function useGetAllMicrophonesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetAllMicrophonesQuery, GetAllMicrophonesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetAllMicrophonesQuery | undefined, GetAllMicrophonesQueryVariables>;
export function useGetAllMicrophonesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetAllMicrophonesQuery, GetAllMicrophonesQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<GetAllMicrophonesQuery, GetAllMicrophonesQueryVariables>(GetAllMicrophonesDocument, options);
        }
export type GetAllMicrophonesQueryHookResult = ReturnType<typeof useGetAllMicrophonesQuery>;
export type GetAllMicrophonesLazyQueryHookResult = ReturnType<typeof useGetAllMicrophonesLazyQuery>;
export type GetAllMicrophonesSuspenseQueryHookResult = ReturnType<typeof useGetAllMicrophonesSuspenseQuery>;
export const GetAudioPathDocument = gql`
    query GetAudioPath {
  audioPath
}
    `;
export function useGetAudioPathQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<GetAudioPathQuery, GetAudioPathQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetAudioPathQuery, GetAudioPathQueryVariables>(GetAudioPathDocument, options);
      }
export function useGetAudioPathLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetAudioPathQuery, GetAudioPathQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetAudioPathQuery, GetAudioPathQueryVariables>(GetAudioPathDocument, options);
        }
// @ts-ignore
export function useGetAudioPathSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<GetAudioPathQuery, GetAudioPathQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetAudioPathQuery, GetAudioPathQueryVariables>;
// @ts-ignore
export function useGetAudioPathSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetAudioPathQuery, GetAudioPathQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetAudioPathQuery | undefined, GetAudioPathQueryVariables>;
export function useGetAudioPathSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetAudioPathQuery, GetAudioPathQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<GetAudioPathQuery, GetAudioPathQueryVariables>(GetAudioPathDocument, options);
        }
export type GetAudioPathQueryHookResult = ReturnType<typeof useGetAudioPathQuery>;
export type GetAudioPathLazyQueryHookResult = ReturnType<typeof useGetAudioPathLazyQuery>;
export type GetAudioPathSuspenseQueryHookResult = ReturnType<typeof useGetAudioPathSuspenseQuery>;
export const SetSelectedMicrophoneDocument = gql`
    mutation SetSelectedMicrophone($name: String!) {
  setSelectedMicrophone(name: $name)
}
    `;
export function useSetSelectedMicrophoneMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SetSelectedMicrophoneMutation, SetSelectedMicrophoneMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SetSelectedMicrophoneMutation, SetSelectedMicrophoneMutationVariables>(SetSelectedMicrophoneDocument, options);
      }
export type SetSelectedMicrophoneMutationHookResult = ReturnType<typeof useSetSelectedMicrophoneMutation>;