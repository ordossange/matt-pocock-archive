import {
  EventObject,
  SingleOrArray,
  InvokeConfig,
  StateMachine,
  Actions,
  DoneEventObject,
  DelayedTransitions,
  Activity,
  Mapper,
  PropertyMapper,
  Condition,
  StateValue,
  ActionObject,
  ActionFunction,
  ActivityConfig,
  DoneInvokeEvent,
  ErrorPlatformEvent,
  InvokeCreator,
  assign,
  send,
  Expr,
} from 'xstate';
import {
  StateWithMatches,
  InterpreterWithMatches,
  RegisteredMachine,
} from '@xstate/compiled';
import { Interpreter } from 'xstate/lib/interpreter';
import { State } from 'xstate/lib/State';
import { StateNode } from 'xstate/lib/StateNode';

declare module '@xstate/compiled' {
  /** Generated Types */
  export class AddUserStateMachine<
    TContext,
    TEvent extends EventObject,
    Id extends 'addUser'
  > extends StateNodeWithGeneratedTypes<TContext, any, TEvent> {
    id: Id;
    states: StateNode<TContext, any, TEvent>['states'];
    _matches:
      | 'idle'
      | 'updating'
      | 'updating.checking'
      | 'updating.updatingUserAccount'
      | 'updating.updatingUserEntity'
      | 'updating.complete'
      | 'creating'
      | 'creating.creatingUserInCognito'
      | 'creating.complete'
      | 'creating.errored'
      | 'complete';
    _options: {
      context?: Partial<TContext>;
      guards: {
        hasChangedWhetherUserIsAdmin: (context: TContext) => boolean;
      };
      actions: {
        goBackToUsersPage:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                | { type: 'CANCEL' }
                | { type: 'done.state.addUserMachine.updating' }
                | { type: 'done.state.addUserMachine.creating' }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    | { type: 'CANCEL' }
                    | { type: 'done.state.addUserMachine.updating' }
                    | { type: 'done.state.addUserMachine.creating' }
                  >
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                | { type: 'CANCEL' }
                | { type: 'done.state.addUserMachine.updating' }
                | { type: 'done.state.addUserMachine.creating' }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    | { type: 'CANCEL' }
                    | { type: 'done.state.addUserMachine.updating' }
                    | { type: 'done.state.addUserMachine.creating' }
                  >
            >;
        reportUpdateSuccessViaToast:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                { type: 'done.state.addUserMachine.updating' }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    { type: 'done.state.addUserMachine.updating' }
                  >
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                { type: 'done.state.addUserMachine.updating' }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    { type: 'done.state.addUserMachine.updating' }
                  >
            >;
        reportErrorViaToast:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                | { type: 'error.platform.updateUserAccount' }
                | { type: 'error.platform.updateUser' }
                | { type: 'error.platform.createUserInCognito' }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    | { type: 'error.platform.updateUserAccount' }
                    | { type: 'error.platform.updateUser' }
                    | { type: 'error.platform.createUserInCognito' }
                  >
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                | { type: 'error.platform.updateUserAccount' }
                | { type: 'error.platform.updateUser' }
                | { type: 'error.platform.createUserInCognito' }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    | { type: 'error.platform.updateUserAccount' }
                    | { type: 'error.platform.updateUser' }
                    | { type: 'error.platform.createUserInCognito' }
                  >
            >;
        reportCreateSuccessViaToast:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                { type: 'done.invoke.createUserInCognito' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'done.invoke.createUserInCognito' }>
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                { type: 'done.invoke.createUserInCognito' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'done.invoke.createUserInCognito' }>
            >;
      };
      services: {
        updateUserAccount:
          | InvokeCreator<
              TContext,
              DoneEventObject,
              Extract<
                TEvent,
                { type: 'done.invoke.updateUserAccount' }
              > extends { data: infer T }
                ? T
                : any
            >
          | StateMachine<any, any, any>;
        updateUser:
          | InvokeCreator<
              TContext,
              Extract<TEvent, { type: 'done.invoke.updateUserAccount' }>,
              Extract<TEvent, { type: 'done.invoke.updateUser' }> extends {
                data: infer T;
              }
                ? T
                : any
            >
          | StateMachine<any, any, any>;
        createUserInCognito:
          | InvokeCreator<
              TContext,
              DoneEventObject,
              Extract<
                TEvent,
                { type: 'done.invoke.createUserInCognito' }
              > extends { data: infer T }
                ? T
                : any
            >
          | StateMachine<any, any, any>;
      };
      devTools?: boolean;
    };
    _subState: {
      targets:
        | '.idle'
        | '.updating'
        | '.creating'
        | '.complete'
        | '#addUserMachine.idle'
        | '#addUserMachine.updating'
        | '#addUserMachine.updating.checking'
        | '#addUserMachine.updating.updatingUserAccount'
        | '#addUserMachine.updating.updatingUserEntity'
        | '#addUserMachine.updating.complete'
        | '#addUserMachine.creating'
        | '#addUserMachine.creating.creatingUserInCognito'
        | '#addUserMachine.creating.complete'
        | '#addUserMachine.creating.errored'
        | '#addUserMachine.complete';
      sources: never;
      states: {
        idle: {
          targets:
            | 'idle'
            | 'updating'
            | 'creating'
            | 'complete'
            | 'updating.checking'
            | 'updating.updatingUserAccount'
            | 'updating.updatingUserEntity'
            | 'updating.complete'
            | 'creating.creatingUserInCognito'
            | 'creating.complete'
            | 'creating.errored'
            | '#addUserMachine.idle'
            | '#addUserMachine.updating'
            | '#addUserMachine.updating.checking'
            | '#addUserMachine.updating.updatingUserAccount'
            | '#addUserMachine.updating.updatingUserEntity'
            | '#addUserMachine.updating.complete'
            | '#addUserMachine.creating'
            | '#addUserMachine.creating.creatingUserInCognito'
            | '#addUserMachine.creating.complete'
            | '#addUserMachine.creating.errored'
            | '#addUserMachine.complete';
          sources: 'REPORT_ERROR';
          states: {};
        };
        updating: {
          targets:
            | 'idle'
            | 'updating'
            | 'creating'
            | 'complete'
            | 'updating.checking'
            | 'updating.updatingUserAccount'
            | 'updating.updatingUserEntity'
            | 'updating.complete'
            | 'creating.creatingUserInCognito'
            | 'creating.complete'
            | 'creating.errored'
            | '.checking'
            | '.updatingUserAccount'
            | '.updatingUserEntity'
            | '.complete'
            | '#addUserMachine.idle'
            | '#addUserMachine.updating'
            | '#addUserMachine.updating.checking'
            | '#addUserMachine.updating.updatingUserAccount'
            | '#addUserMachine.updating.updatingUserEntity'
            | '#addUserMachine.updating.complete'
            | '#addUserMachine.creating'
            | '#addUserMachine.creating.creatingUserInCognito'
            | '#addUserMachine.creating.complete'
            | '#addUserMachine.creating.errored'
            | '#addUserMachine.complete';
          sources: 'SUBMIT_UPDATE';
          states: {
            checking: {
              targets:
                | 'checking'
                | 'updatingUserAccount'
                | 'updatingUserEntity'
                | 'complete'
                | '#addUserMachine.idle'
                | '#addUserMachine.updating'
                | '#addUserMachine.updating.checking'
                | '#addUserMachine.updating.updatingUserAccount'
                | '#addUserMachine.updating.updatingUserEntity'
                | '#addUserMachine.updating.complete'
                | '#addUserMachine.creating'
                | '#addUserMachine.creating.creatingUserInCognito'
                | '#addUserMachine.creating.complete'
                | '#addUserMachine.creating.errored'
                | '#addUserMachine.complete';
              sources: never;
              states: {};
            };
            updatingUserAccount: {
              targets:
                | 'checking'
                | 'updatingUserAccount'
                | 'updatingUserEntity'
                | 'complete'
                | '#addUserMachine.idle'
                | '#addUserMachine.updating'
                | '#addUserMachine.updating.checking'
                | '#addUserMachine.updating.updatingUserAccount'
                | '#addUserMachine.updating.updatingUserEntity'
                | '#addUserMachine.updating.complete'
                | '#addUserMachine.creating'
                | '#addUserMachine.creating.creatingUserInCognito'
                | '#addUserMachine.creating.complete'
                | '#addUserMachine.creating.errored'
                | '#addUserMachine.complete';
              sources: never;
              states: {};
            };
            updatingUserEntity: {
              targets:
                | 'checking'
                | 'updatingUserAccount'
                | 'updatingUserEntity'
                | 'complete'
                | '#addUserMachine.idle'
                | '#addUserMachine.updating'
                | '#addUserMachine.updating.checking'
                | '#addUserMachine.updating.updatingUserAccount'
                | '#addUserMachine.updating.updatingUserEntity'
                | '#addUserMachine.updating.complete'
                | '#addUserMachine.creating'
                | '#addUserMachine.creating.creatingUserInCognito'
                | '#addUserMachine.creating.complete'
                | '#addUserMachine.creating.errored'
                | '#addUserMachine.complete';
              sources: 'done.invoke.updateUserAccount';
              states: {};
            };
            complete: {
              targets:
                | 'checking'
                | 'updatingUserAccount'
                | 'updatingUserEntity'
                | 'complete'
                | '#addUserMachine.idle'
                | '#addUserMachine.updating'
                | '#addUserMachine.updating.checking'
                | '#addUserMachine.updating.updatingUserAccount'
                | '#addUserMachine.updating.updatingUserEntity'
                | '#addUserMachine.updating.complete'
                | '#addUserMachine.creating'
                | '#addUserMachine.creating.creatingUserInCognito'
                | '#addUserMachine.creating.complete'
                | '#addUserMachine.creating.errored'
                | '#addUserMachine.complete';
              sources: 'done.invoke.updateUser';
              states: {};
            };
          };
        };
        creating: {
          targets:
            | 'idle'
            | 'updating'
            | 'creating'
            | 'complete'
            | 'updating.checking'
            | 'updating.updatingUserAccount'
            | 'updating.updatingUserEntity'
            | 'updating.complete'
            | 'creating.creatingUserInCognito'
            | 'creating.complete'
            | 'creating.errored'
            | '.creatingUserInCognito'
            | '.complete'
            | '.errored'
            | '#addUserMachine.idle'
            | '#addUserMachine.updating'
            | '#addUserMachine.updating.checking'
            | '#addUserMachine.updating.updatingUserAccount'
            | '#addUserMachine.updating.updatingUserEntity'
            | '#addUserMachine.updating.complete'
            | '#addUserMachine.creating'
            | '#addUserMachine.creating.creatingUserInCognito'
            | '#addUserMachine.creating.complete'
            | '#addUserMachine.creating.errored'
            | '#addUserMachine.complete';
          sources: 'SUBMIT_CREATE';
          states: {
            creatingUserInCognito: {
              targets:
                | 'creatingUserInCognito'
                | 'complete'
                | 'errored'
                | '#addUserMachine.idle'
                | '#addUserMachine.updating'
                | '#addUserMachine.updating.checking'
                | '#addUserMachine.updating.updatingUserAccount'
                | '#addUserMachine.updating.updatingUserEntity'
                | '#addUserMachine.updating.complete'
                | '#addUserMachine.creating'
                | '#addUserMachine.creating.creatingUserInCognito'
                | '#addUserMachine.creating.complete'
                | '#addUserMachine.creating.errored'
                | '#addUserMachine.complete';
              sources: never;
              states: {};
            };
            complete: {
              targets:
                | 'creatingUserInCognito'
                | 'complete'
                | 'errored'
                | '#addUserMachine.idle'
                | '#addUserMachine.updating'
                | '#addUserMachine.updating.checking'
                | '#addUserMachine.updating.updatingUserAccount'
                | '#addUserMachine.updating.updatingUserEntity'
                | '#addUserMachine.updating.complete'
                | '#addUserMachine.creating'
                | '#addUserMachine.creating.creatingUserInCognito'
                | '#addUserMachine.creating.complete'
                | '#addUserMachine.creating.errored'
                | '#addUserMachine.complete';
              sources: 'done.invoke.createUserInCognito';
              states: {};
            };
            errored: {
              targets:
                | 'creatingUserInCognito'
                | 'complete'
                | 'errored'
                | '#addUserMachine.idle'
                | '#addUserMachine.updating'
                | '#addUserMachine.updating.checking'
                | '#addUserMachine.updating.updatingUserAccount'
                | '#addUserMachine.updating.updatingUserEntity'
                | '#addUserMachine.updating.complete'
                | '#addUserMachine.creating'
                | '#addUserMachine.creating.creatingUserInCognito'
                | '#addUserMachine.creating.complete'
                | '#addUserMachine.creating.errored'
                | '#addUserMachine.complete';
              sources: 'error.platform.createUserInCognito';
              states: {};
            };
          };
        };
        complete: {
          targets:
            | 'idle'
            | 'updating'
            | 'creating'
            | 'complete'
            | 'updating.checking'
            | 'updating.updatingUserAccount'
            | 'updating.updatingUserEntity'
            | 'updating.complete'
            | 'creating.creatingUserInCognito'
            | 'creating.complete'
            | 'creating.errored'
            | '#addUserMachine.idle'
            | '#addUserMachine.updating'
            | '#addUserMachine.updating.checking'
            | '#addUserMachine.updating.updatingUserAccount'
            | '#addUserMachine.updating.updatingUserEntity'
            | '#addUserMachine.updating.complete'
            | '#addUserMachine.creating'
            | '#addUserMachine.creating.creatingUserInCognito'
            | '#addUserMachine.creating.complete'
            | '#addUserMachine.creating.errored'
            | '#addUserMachine.complete';
          sources:
            | 'done.state.addUserMachine.updating'
            | 'done.state.addUserMachine.creating';
          states: {};
        };
      };
    };
  }
  export class BeenClickedMachineStateMachine<
    TContext,
    TEvent extends EventObject,
    Id extends 'beenClickedMachine'
  > extends StateNodeWithGeneratedTypes<TContext, any, TEvent> {
    id: Id;
    states: StateNode<TContext, any, TEvent>['states'];
    _matches: 'notClicked' | 'hasBeenClicked';
    _options: {
      context?: Partial<TContext>;
      devTools?: boolean;
    };
    _subState: {
      targets:
        | '.notClicked'
        | '.hasBeenClicked'
        | '#hasBeenClickedMachine.notClicked'
        | '#hasBeenClickedMachine.hasBeenClicked';
      sources: never;
      states: {
        notClicked: {
          targets:
            | 'notClicked'
            | 'hasBeenClicked'
            | '#hasBeenClickedMachine.notClicked'
            | '#hasBeenClickedMachine.hasBeenClicked';
          sources: 'xstate.after(5000)#hasBeenClickedMachine.hasBeenClicked';
          states: {};
        };
        hasBeenClicked: {
          targets:
            | 'notClicked'
            | 'hasBeenClicked'
            | '#hasBeenClickedMachine.notClicked'
            | '#hasBeenClickedMachine.hasBeenClicked';
          sources: 'CLICK';
          states: {};
        };
      };
    };
  }
  export class MatterportDemoMachineStateMachine<
    TContext,
    TEvent extends EventObject,
    Id extends 'matterportDemoMachine'
  > extends StateNodeWithGeneratedTypes<TContext, any, TEvent> {
    id: Id;
    states: StateNode<TContext, any, TEvent>['states'];
    _matches:
      | 'awaitingPermissions'
      | 'awaitingPermissions.makingInitialCheck'
      | 'awaitingPermissions.errored'
      | 'awaitingPermissions.isLoggedInAsAUser'
      | 'awaitingPermissions.isTryingToAccessViaPin'
      | 'awaitingPermissions.isTryingToAccessViaPin.checkingForSessionIdInLocalStorage'
      | 'awaitingPermissions.isTryingToAccessViaPin.checkingUserPin'
      | 'awaitingPermissions.isTryingToAccessViaPin.errored'
      | 'awaitingPermissions.isTryingToAccessViaPin.checksComplete'
      | 'awaitingPermissions.awaitingFirstPacketOfData'
      | 'awaitingPermissions.complete'
      | 'processingData'
      | 'creatingUserViewing'
      | 'waitingForSomeoneElseToLeave'
      | 'waitingForSomeoneElseToLeave.waiting'
      | 'waitingForSomeoneElseToLeave.canJoin'
      | 'waitingForSomeoneElseToLeave.joining'
      | 'inViewerWaitingArea'
      | 'inViewerWaitingArea.waiting'
      | 'inViewerWaitingArea.meetingIsReady'
      | 'inViewerWaitingArea.readyToJoin'
      | 'youDoNotHavePermissionToViewThisPage'
      | 'viewingHasEnded'
      | 'askingHostViewingEndingOptions'
      | 'inViewing'
      | 'inViewing.changePropertyModal'
      | 'inViewing.changePropertyModal.open'
      | 'inViewing.changePropertyModal.closed'
      | 'inViewing.excessViewerWarning'
      | 'inViewing.excessViewerWarning.hasNotWarned'
      | 'inViewing.excessViewerWarning.hasWarned'
      | 'inViewing.chatTabs'
      | 'inViewing.chatTabs.chatTab'
      | 'inViewing.chatTabs.callTab'
      | 'inViewing.chatTabs.callTab.noNotificationBadge'
      | 'inViewing.chatTabs.callTab.showNotificationBadge'
      | 'inViewing.mobileChatTabs'
      | 'inViewing.mobileChatTabs.noTabOpen'
      | 'inViewing.mobileChatTabs.noTabOpen.noNotificationBadge'
      | 'inViewing.mobileChatTabs.noTabOpen.showNotificationBadge'
      | 'inViewing.mobileChatTabs.chatTabOpen'
      | 'inViewing.mobileChatTabs.callTabOpen'
      | 'inViewing.mobileChatTabs.callTabOpen.noNotificationBadge'
      | 'inViewing.mobileChatTabs.callTabOpen.showNotificationBadge'
      | 'inViewing.callStatus'
      | 'inViewing.callStatus.notInCall'
      | 'inViewing.callStatus.requestingTwilioAudioOptions'
      | 'inViewing.callStatus.showingInitialCallOptionsModal'
      | 'inViewing.callStatus.beginningCall'
      | 'inViewing.callStatus.inCall'
      | 'inViewing.callStatus.inCall.callOptionsModal'
      | 'inViewing.callStatus.inCall.callOptionsModal.closed'
      | 'inViewing.callStatus.inCall.callOptionsModal.open'
      | 'inViewing.callStatus.inCall.video'
      | 'inViewing.callStatus.inCall.video.checking'
      | 'inViewing.callStatus.inCall.video.noVideo'
      | 'inViewing.callStatus.inCall.video.showingVideoOptions'
      | 'inViewing.callStatus.inCall.video.video'
      | 'inViewing.callStatus.inCall.microphone'
      | 'inViewing.callStatus.inCall.microphone.checking'
      | 'inViewing.callStatus.inCall.microphone.muted'
      | 'inViewing.callStatus.inCall.microphone.unmuted'
      | 'inViewing.callStatus.callErrored';
    _options: {
      context?: Partial<TContext>;
      guards: {
        hasNotLoggedInBefore: (
          context: TContext,
          event: Extract<
            TEvent,
            { type: 'done.state.(machine).awaitingPermissions' }
          >,
        ) => boolean;
        checkIfUserIsTryingToAccessViaPin: (context: TContext) => boolean;
        isLoggedInAsAUser: (context: TContext) => boolean;
        isNotTheHostOfTheViewing: (
          context: TContext,
          event: Extract<TEvent, { type: 'RECEIVE_DATA' }>,
        ) => boolean;
        dataHasErrored: (
          context: TContext,
          event: Extract<TEvent, { type: 'RECEIVE_DATA' }>,
        ) => boolean;
        isTheHostOfTheViewing: (
          context: TContext,
          event: Extract<TEvent, { type: 'RECEIVE_DATA' }>,
        ) => boolean;
        hasAccessToTheViewing: (
          context: TContext,
          event: Extract<TEvent, { type: 'RECEIVE_DATA' }>,
        ) => boolean;
        hasNoAccessToTheViewing: (context: TContext) => boolean;
        viewingHasEnded: (context: TContext) => boolean;
        isHost: (
          context: TContext,
          event: Extract<
            TEvent,
            | { type: 'END_CALL' }
            | { type: 'GIVE_CONTROL_TO_VIEWER' }
            | { type: 'RETRIEVE_CONTROL_AS_HOST' }
            | { type: 'REQUEST_CONTROL_AS_VIEWER' }
            | { type: 'TURN_ON_VIDEO' }
          >,
        ) => boolean;
        thereAreTooManyPeopleInTheViewing: (context: TContext) => boolean;
        hostIsNotHere: (context: TContext) => boolean;
        userThatIsWaitingCanJoin: (
          context: TContext,
          event: Extract<TEvent, { type: 'RECEIVE_DATA' }>,
        ) => boolean;
        isNotHost: (
          context: TContext,
          event: Extract<TEvent, { type: 'GIVE_CONTROL_BACK_TO_HOST' }>,
        ) => boolean;
        isAnonymousViewer: (
          context: TContext,
          event: Extract<
            TEvent,
            { type: 'REQUEST_CONTROL_AS_VIEWER' } | { type: 'SEND_MESSAGE' }
          >,
        ) => boolean;
        isLoggedInUser: (
          context: TContext,
          event: Extract<
            TEvent,
            { type: 'REQUEST_CONTROL_AS_VIEWER' } | { type: 'SEND_MESSAGE' }
          >,
        ) => boolean;
        canUpdateTheProperty: (
          context: TContext,
          event: Extract<TEvent, { type: 'UPDATE_PROPERTY' }>,
        ) => boolean;
        choseNoVideo: (context: TContext) => boolean;
        hasSelectedAVideoInputDevice: (
          context: TContext,
          event: Extract<TEvent, { type: 'CONFIRM_VIDEO_OPTION' }>,
        ) => boolean;
        choseMicrophoneMuted: (context: TContext) => boolean;
      };
      actions: {
        assignDataToContext:
          | ActionObject<
              TContext,
              Extract<TEvent, { type: 'RECEIVE_DATA' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'RECEIVE_DATA' }>
            >
          | ActionFunction<
              TContext,
              Extract<TEvent, { type: 'RECEIVE_DATA' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'RECEIVE_DATA' }>
            >;
        saveSessionIdToLocalStorage:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                { type: 'done.invoke.checkUserPin' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'done.invoke.checkUserPin' }>
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                { type: 'done.invoke.checkUserPin' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'done.invoke.checkUserPin' }>
            >;
        clearAnonymousSessionId:
          | ActionObject<
              TContext,
              Extract<TEvent, { type: 'RECEIVE_DATA' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'RECEIVE_DATA' }>
            >
          | ActionFunction<
              TContext,
              Extract<TEvent, { type: 'RECEIVE_DATA' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'RECEIVE_DATA' }>
            >;
        reportThatViewersAreWaiting:
          | ActionObject<TContext, TEvent>
          | ActionFunction<TContext, TEvent>;
        goToScheduledViewingsPage:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                | { type: 'SEND_FOLLOWUP_EMAIL_TO_ATTENDEES' }
                | { type: 'REFUSE_SEND_FOLLOWUP_EMAIL_TO_ATTENDEES' }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    | { type: 'SEND_FOLLOWUP_EMAIL_TO_ATTENDEES' }
                    | { type: 'REFUSE_SEND_FOLLOWUP_EMAIL_TO_ATTENDEES' }
                  >
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                | { type: 'SEND_FOLLOWUP_EMAIL_TO_ATTENDEES' }
                | { type: 'REFUSE_SEND_FOLLOWUP_EMAIL_TO_ATTENDEES' }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    | { type: 'SEND_FOLLOWUP_EMAIL_TO_ATTENDEES' }
                    | { type: 'REFUSE_SEND_FOLLOWUP_EMAIL_TO_ATTENDEES' }
                  >
            >;
        reportShouldSendFollowupToAttendees:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                { type: 'SEND_FOLLOWUP_EMAIL_TO_ATTENDEES' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'SEND_FOLLOWUP_EMAIL_TO_ATTENDEES' }>
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                { type: 'SEND_FOLLOWUP_EMAIL_TO_ATTENDEES' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'SEND_FOLLOWUP_EMAIL_TO_ATTENDEES' }>
            >;
        showToastSayingFollowupEmailHasSent:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                { type: 'SEND_FOLLOWUP_EMAIL_TO_ATTENDEES' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'SEND_FOLLOWUP_EMAIL_TO_ATTENDEES' }>
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                { type: 'SEND_FOLLOWUP_EMAIL_TO_ATTENDEES' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'SEND_FOLLOWUP_EMAIL_TO_ATTENDEES' }>
            >;
        endViewing:
          | ActionObject<
              TContext,
              Extract<TEvent, { type: 'END_CALL' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'END_CALL' }>
            >
          | ActionFunction<
              TContext,
              Extract<TEvent, { type: 'END_CALL' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'END_CALL' }>
            >;
        endCallInTwilio:
          | ActionObject<
              TContext,
              Extract<TEvent, { type: 'END_CALL' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'END_CALL' }>
            >
          | ActionFunction<
              TContext,
              Extract<TEvent, { type: 'END_CALL' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'END_CALL' }>
            >;
        quitWindow:
          | ActionObject<
              TContext,
              Extract<TEvent, { type: 'END_CALL' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'END_CALL' }>
            >
          | ActionFunction<
              TContext,
              Extract<TEvent, { type: 'END_CALL' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'END_CALL' }>
            >;
        giveControlToHost:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                | { type: 'GIVE_CONTROL_BACK_TO_HOST' }
                | { type: 'RETRIEVE_CONTROL_AS_HOST' }
                | { type: 'REQUEST_CONTROL_AS_VIEWER' }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    | { type: 'GIVE_CONTROL_BACK_TO_HOST' }
                    | { type: 'RETRIEVE_CONTROL_AS_HOST' }
                    | { type: 'REQUEST_CONTROL_AS_VIEWER' }
                  >
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                | { type: 'GIVE_CONTROL_BACK_TO_HOST' }
                | { type: 'RETRIEVE_CONTROL_AS_HOST' }
                | { type: 'REQUEST_CONTROL_AS_VIEWER' }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    | { type: 'GIVE_CONTROL_BACK_TO_HOST' }
                    | { type: 'RETRIEVE_CONTROL_AS_HOST' }
                    | { type: 'REQUEST_CONTROL_AS_VIEWER' }
                  >
            >;
        giveControlToViewer:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                { type: 'GIVE_CONTROL_TO_VIEWER' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'GIVE_CONTROL_TO_VIEWER' }>
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                { type: 'GIVE_CONTROL_TO_VIEWER' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'GIVE_CONTROL_TO_VIEWER' }>
            >;
        requestControlAsAnonymousViewer:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                { type: 'REQUEST_CONTROL_AS_VIEWER' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'REQUEST_CONTROL_AS_VIEWER' }>
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                { type: 'REQUEST_CONTROL_AS_VIEWER' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'REQUEST_CONTROL_AS_VIEWER' }>
            >;
        requestControlAsLoggedInUser:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                { type: 'REQUEST_CONTROL_AS_VIEWER' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'REQUEST_CONTROL_AS_VIEWER' }>
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                { type: 'REQUEST_CONTROL_AS_VIEWER' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'REQUEST_CONTROL_AS_VIEWER' }>
            >;
        sendMessageAsAnonymousViewer:
          | ActionObject<
              TContext,
              Extract<TEvent, { type: 'SEND_MESSAGE' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'SEND_MESSAGE' }>
            >
          | ActionFunction<
              TContext,
              Extract<TEvent, { type: 'SEND_MESSAGE' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'SEND_MESSAGE' }>
            >;
        sendMessageAsLoggedInUser:
          | ActionObject<
              TContext,
              Extract<TEvent, { type: 'SEND_MESSAGE' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'SEND_MESSAGE' }>
            >
          | ActionFunction<
              TContext,
              Extract<TEvent, { type: 'SEND_MESSAGE' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'SEND_MESSAGE' }>
            >;
        updateViewingProperty:
          | ActionObject<
              TContext,
              Extract<TEvent, { type: 'UPDATE_PROPERTY' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'UPDATE_PROPERTY' }>
            >
          | ActionFunction<
              TContext,
              Extract<TEvent, { type: 'UPDATE_PROPERTY' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'UPDATE_PROPERTY' }>
            >;
        showToastThatUserIsNotAllowedToUpdateTheProperty:
          | ActionObject<
              TContext,
              Extract<TEvent, { type: 'UPDATE_PROPERTY' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'UPDATE_PROPERTY' }>
            >
          | ActionFunction<
              TContext,
              Extract<TEvent, { type: 'UPDATE_PROPERTY' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'UPDATE_PROPERTY' }>
            >;
        assignOptionsToState:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                { type: 'done.invoke.requestTwilioAudioOptions' }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    { type: 'done.invoke.requestTwilioAudioOptions' }
                  >
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                { type: 'done.invoke.requestTwilioAudioOptions' }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    { type: 'done.invoke.requestTwilioAudioOptions' }
                  >
            >;
        assignDeviceToContext:
          | ActionObject<
              TContext,
              Extract<TEvent, { type: 'CHOOSE_DEVICE' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'CHOOSE_DEVICE' }>
            >
          | ActionFunction<
              TContext,
              Extract<TEvent, { type: 'CHOOSE_DEVICE' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'CHOOSE_DEVICE' }>
            >;
        tellTwilioThatIChoseANewDevice:
          | ActionObject<
              TContext,
              Extract<TEvent, { type: 'CHOOSE_DEVICE' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'CHOOSE_DEVICE' }>
            >
          | ActionFunction<
              TContext,
              Extract<TEvent, { type: 'CHOOSE_DEVICE' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'CHOOSE_DEVICE' }>
            >;
        turnOnVideoOnTwilio:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                { type: 'CONFIRM_VIDEO_OPTION' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'CONFIRM_VIDEO_OPTION' }>
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                { type: 'CONFIRM_VIDEO_OPTION' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'CONFIRM_VIDEO_OPTION' }>
            >;
        turnOffVideoOnTwilio:
          | ActionObject<
              TContext,
              Extract<TEvent, { type: 'HIDE_VIDEO' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'HIDE_VIDEO' }>
            >
          | ActionFunction<
              TContext,
              Extract<TEvent, { type: 'HIDE_VIDEO' }> extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'HIDE_VIDEO' }>
            >;
        startDataStream:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                {
                  type: 'done.state.(machine).awaitingPermissions.isTryingToAccessViaPin';
                }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    {
                      type: 'done.state.(machine).awaitingPermissions.isTryingToAccessViaPin';
                    }
                  >
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                {
                  type: 'done.state.(machine).awaitingPermissions.isTryingToAccessViaPin';
                }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    {
                      type: 'done.state.(machine).awaitingPermissions.isTryingToAccessViaPin';
                    }
                  >
            >;
        reportHasNotJoinedCall:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                | { type: 'REFUSE_TO_JOIN_CALL' }
                | { type: 'error.platform.requestTwilioAudioOptions' }
                | { type: 'error.platform.joiningTwilioCall' }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    | { type: 'REFUSE_TO_JOIN_CALL' }
                    | { type: 'error.platform.requestTwilioAudioOptions' }
                    | { type: 'error.platform.joiningTwilioCall' }
                  >
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                | { type: 'REFUSE_TO_JOIN_CALL' }
                | { type: 'error.platform.requestTwilioAudioOptions' }
                | { type: 'error.platform.joiningTwilioCall' }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    | { type: 'REFUSE_TO_JOIN_CALL' }
                    | { type: 'error.platform.requestTwilioAudioOptions' }
                    | { type: 'error.platform.joiningTwilioCall' }
                  >
            >;
        reportHasJoinedCall:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                { type: 'done.invoke.joiningTwilioCall' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'done.invoke.joiningTwilioCall' }>
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                { type: 'done.invoke.joiningTwilioCall' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'done.invoke.joiningTwilioCall' }>
            >;
        reportHostIsNotSharingVideo:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                { type: 'CANCEL_VIDEO_OPTIONS_MODAL' } | { type: 'HIDE_VIDEO' }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    | { type: 'CANCEL_VIDEO_OPTIONS_MODAL' }
                    | { type: 'HIDE_VIDEO' }
                  >
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                { type: 'CANCEL_VIDEO_OPTIONS_MODAL' } | { type: 'HIDE_VIDEO' }
              > extends undefined
                ? TEvent
                : Extract<
                    TEvent,
                    | { type: 'CANCEL_VIDEO_OPTIONS_MODAL' }
                    | { type: 'HIDE_VIDEO' }
                  >
            >;
        reportHostIsSharingVideo:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                { type: 'CONFIRM_VIDEO_OPTION' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'CONFIRM_VIDEO_OPTION' }>
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                { type: 'CONFIRM_VIDEO_OPTION' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'CONFIRM_VIDEO_OPTION' }>
            >;
        ensureMicrophoneMuted:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                { type: 'TOGGLE_MUTE' } | { type: 'MUTE' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'TOGGLE_MUTE' } | { type: 'MUTE' }>
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                { type: 'TOGGLE_MUTE' } | { type: 'MUTE' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'TOGGLE_MUTE' } | { type: 'MUTE' }>
            >;
        ensureMicrophoneUnmuted:
          | ActionObject<
              TContext,
              Extract<
                TEvent,
                { type: 'TOGGLE_MUTE' } | { type: 'UNMUTE' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'TOGGLE_MUTE' } | { type: 'UNMUTE' }>
            >
          | ActionFunction<
              TContext,
              Extract<
                TEvent,
                { type: 'TOGGLE_MUTE' } | { type: 'UNMUTE' }
              > extends undefined
                ? TEvent
                : Extract<TEvent, { type: 'TOGGLE_MUTE' } | { type: 'UNMUTE' }>
            >;
      };
      services: {
        createUserViewing:
          | InvokeCreator<
              TContext,
              Extract<
                TEvent,
                { type: 'done.state.(machine).awaitingPermissions' }
              >,
              Extract<
                TEvent,
                { type: 'done.invoke.createUserViewing' }
              > extends { data: infer T }
                ? T
                : any
            >
          | StateMachine<any, any, any>;
        checkForSessionId:
          | InvokeCreator<
              TContext,
              DoneEventObject,
              Extract<
                TEvent,
                { type: 'done.invoke.checkForSessionId' }
              > extends { data: infer T }
                ? T
                : any
            >
          | StateMachine<any, any, any>;
        checkUserPin:
          | InvokeCreator<
              TContext,
              Extract<TEvent, { type: 'done.invoke.checkForSessionId' }>,
              Extract<TEvent, { type: 'done.invoke.checkUserPin' }> extends {
                data: infer T;
              }
                ? T
                : any
            >
          | StateMachine<any, any, any>;
        requestTwilioAudioOptions:
          | InvokeCreator<
              TContext,
              Extract<TEvent, { type: 'JOIN_CALL' }>,
              Extract<
                TEvent,
                { type: 'done.invoke.requestTwilioAudioOptions' }
              > extends { data: infer T }
                ? T
                : any
            >
          | StateMachine<any, any, any>;
        joiningTwilioCall:
          | InvokeCreator<
              TContext,
              Extract<
                TEvent,
                { type: 'BEGIN_CALL' } | { type: 'BEGIN_CALL_MUTED' }
              >,
              Extract<
                TEvent,
                { type: 'done.invoke.joiningTwilioCall' }
              > extends { data: infer T }
                ? T
                : any
            >
          | StateMachine<any, any, any>;
      };
      activities: {
        updateViewingWithMyPresence: ActivityConfig<TContext, TEvent>;
      };
      devTools?: boolean;
    };
    _subState: {
      targets:
        | '.awaitingPermissions'
        | '.processingData'
        | '.creatingUserViewing'
        | '.waitingForSomeoneElseToLeave'
        | '.inViewerWaitingArea'
        | '.youDoNotHavePermissionToViewThisPage'
        | '.viewingHasEnded'
        | '.askingHostViewingEndingOptions'
        | '.inViewing'
        | '#mobileChatTabsNoTabOpen'
        | '#mobileChatTabsNoTabOpen.noNotificationBadge'
        | '#mobileChatTabsNoTabOpen.showNotificationBadge'
        | '#mobileChatTabsCallTabOpen'
        | '#mobileChatTabsCallTabOpen.noNotificationBadge'
        | '#mobileChatTabsCallTabOpen.showNotificationBadge';
      sources: never;
      states: {
        awaitingPermissions: {
          targets:
            | 'awaitingPermissions'
            | 'processingData'
            | 'creatingUserViewing'
            | 'waitingForSomeoneElseToLeave'
            | 'inViewerWaitingArea'
            | 'youDoNotHavePermissionToViewThisPage'
            | 'viewingHasEnded'
            | 'askingHostViewingEndingOptions'
            | 'inViewing'
            | 'awaitingPermissions.makingInitialCheck'
            | 'awaitingPermissions.errored'
            | 'awaitingPermissions.isLoggedInAsAUser'
            | 'awaitingPermissions.isTryingToAccessViaPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingForSessionIdInLocalStorage'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingUserPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.errored'
            | 'awaitingPermissions.isTryingToAccessViaPin.checksComplete'
            | 'awaitingPermissions.awaitingFirstPacketOfData'
            | 'awaitingPermissions.complete'
            | 'waitingForSomeoneElseToLeave.waiting'
            | 'waitingForSomeoneElseToLeave.canJoin'
            | 'waitingForSomeoneElseToLeave.joining'
            | 'inViewerWaitingArea.waiting'
            | 'inViewerWaitingArea.meetingIsReady'
            | 'inViewerWaitingArea.readyToJoin'
            | 'inViewing.changePropertyModal'
            | 'inViewing.changePropertyModal.open'
            | 'inViewing.changePropertyModal.closed'
            | 'inViewing.excessViewerWarning'
            | 'inViewing.excessViewerWarning.hasNotWarned'
            | 'inViewing.excessViewerWarning.hasWarned'
            | 'inViewing.chatTabs'
            | 'inViewing.chatTabs.chatTab'
            | 'inViewing.chatTabs.callTab'
            | 'inViewing.chatTabs.callTab.noNotificationBadge'
            | 'inViewing.chatTabs.callTab.showNotificationBadge'
            | 'inViewing.mobileChatTabs'
            | 'inViewing.mobileChatTabs.noTabOpen'
            | 'inViewing.mobileChatTabs.noTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.noTabOpen.showNotificationBadge'
            | 'inViewing.mobileChatTabs.chatTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.callTabOpen.showNotificationBadge'
            | 'inViewing.callStatus'
            | 'inViewing.callStatus.notInCall'
            | 'inViewing.callStatus.requestingTwilioAudioOptions'
            | 'inViewing.callStatus.showingInitialCallOptionsModal'
            | 'inViewing.callStatus.beginningCall'
            | 'inViewing.callStatus.inCall'
            | 'inViewing.callStatus.inCall.callOptionsModal'
            | 'inViewing.callStatus.inCall.callOptionsModal.closed'
            | 'inViewing.callStatus.inCall.callOptionsModal.open'
            | 'inViewing.callStatus.inCall.video'
            | 'inViewing.callStatus.inCall.video.checking'
            | 'inViewing.callStatus.inCall.video.noVideo'
            | 'inViewing.callStatus.inCall.video.showingVideoOptions'
            | 'inViewing.callStatus.inCall.video.video'
            | 'inViewing.callStatus.inCall.microphone'
            | 'inViewing.callStatus.inCall.microphone.checking'
            | 'inViewing.callStatus.inCall.microphone.muted'
            | 'inViewing.callStatus.inCall.microphone.unmuted'
            | 'inViewing.callStatus.callErrored'
            | '.makingInitialCheck'
            | '.errored'
            | '.isLoggedInAsAUser'
            | '.isTryingToAccessViaPin'
            | '.awaitingFirstPacketOfData'
            | '.complete'
            | '#mobileChatTabsNoTabOpen'
            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
            | '#mobileChatTabsCallTabOpen'
            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
          sources: never;
          states: {
            makingInitialCheck: {
              targets:
                | 'makingInitialCheck'
                | 'errored'
                | 'isLoggedInAsAUser'
                | 'isTryingToAccessViaPin'
                | 'awaitingFirstPacketOfData'
                | 'complete'
                | 'isTryingToAccessViaPin.checkingForSessionIdInLocalStorage'
                | 'isTryingToAccessViaPin.checkingUserPin'
                | 'isTryingToAccessViaPin.errored'
                | 'isTryingToAccessViaPin.checksComplete'
                | '#mobileChatTabsNoTabOpen'
                | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                | '#mobileChatTabsCallTabOpen'
                | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                | '#mobileChatTabsCallTabOpen.showNotificationBadge';
              sources: never;
              states: {};
            };
            errored: {
              targets:
                | 'makingInitialCheck'
                | 'errored'
                | 'isLoggedInAsAUser'
                | 'isTryingToAccessViaPin'
                | 'awaitingFirstPacketOfData'
                | 'complete'
                | 'isTryingToAccessViaPin.checkingForSessionIdInLocalStorage'
                | 'isTryingToAccessViaPin.checkingUserPin'
                | 'isTryingToAccessViaPin.errored'
                | 'isTryingToAccessViaPin.checksComplete'
                | '#mobileChatTabsNoTabOpen'
                | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                | '#mobileChatTabsCallTabOpen'
                | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                | '#mobileChatTabsCallTabOpen.showNotificationBadge';
              sources: 'RECEIVE_DATA';
              states: {};
            };
            isLoggedInAsAUser: {
              targets:
                | 'makingInitialCheck'
                | 'errored'
                | 'isLoggedInAsAUser'
                | 'isTryingToAccessViaPin'
                | 'awaitingFirstPacketOfData'
                | 'complete'
                | 'isTryingToAccessViaPin.checkingForSessionIdInLocalStorage'
                | 'isTryingToAccessViaPin.checkingUserPin'
                | 'isTryingToAccessViaPin.errored'
                | 'isTryingToAccessViaPin.checksComplete'
                | '#mobileChatTabsNoTabOpen'
                | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                | '#mobileChatTabsCallTabOpen'
                | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                | '#mobileChatTabsCallTabOpen.showNotificationBadge';
              sources: never;
              states: {};
            };
            isTryingToAccessViaPin: {
              targets:
                | 'makingInitialCheck'
                | 'errored'
                | 'isLoggedInAsAUser'
                | 'isTryingToAccessViaPin'
                | 'awaitingFirstPacketOfData'
                | 'complete'
                | 'isTryingToAccessViaPin.checkingForSessionIdInLocalStorage'
                | 'isTryingToAccessViaPin.checkingUserPin'
                | 'isTryingToAccessViaPin.errored'
                | 'isTryingToAccessViaPin.checksComplete'
                | '.checkingForSessionIdInLocalStorage'
                | '.checkingUserPin'
                | '.errored'
                | '.checksComplete'
                | '#mobileChatTabsNoTabOpen'
                | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                | '#mobileChatTabsCallTabOpen'
                | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                | '#mobileChatTabsCallTabOpen.showNotificationBadge';
              sources: never;
              states: {
                checkingForSessionIdInLocalStorage: {
                  targets:
                    | 'checkingForSessionIdInLocalStorage'
                    | 'checkingUserPin'
                    | 'errored'
                    | 'checksComplete'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources: never;
                  states: {};
                };
                checkingUserPin: {
                  targets:
                    | 'checkingForSessionIdInLocalStorage'
                    | 'checkingUserPin'
                    | 'errored'
                    | 'checksComplete'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources: 'done.invoke.checkForSessionId';
                  states: {};
                };
                errored: {
                  targets:
                    | 'checkingForSessionIdInLocalStorage'
                    | 'checkingUserPin'
                    | 'errored'
                    | 'checksComplete'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources: 'error.platform.checkUserPin';
                  states: {};
                };
                checksComplete: {
                  targets:
                    | 'checkingForSessionIdInLocalStorage'
                    | 'checkingUserPin'
                    | 'errored'
                    | 'checksComplete'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources:
                    | 'done.invoke.checkForSessionId'
                    | 'done.invoke.checkUserPin';
                  states: {};
                };
              };
            };
            awaitingFirstPacketOfData: {
              targets:
                | 'makingInitialCheck'
                | 'errored'
                | 'isLoggedInAsAUser'
                | 'isTryingToAccessViaPin'
                | 'awaitingFirstPacketOfData'
                | 'complete'
                | 'isTryingToAccessViaPin.checkingForSessionIdInLocalStorage'
                | 'isTryingToAccessViaPin.checkingUserPin'
                | 'isTryingToAccessViaPin.errored'
                | 'isTryingToAccessViaPin.checksComplete'
                | '#mobileChatTabsNoTabOpen'
                | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                | '#mobileChatTabsCallTabOpen'
                | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                | '#mobileChatTabsCallTabOpen.showNotificationBadge';
              sources: 'done.state.(machine).awaitingPermissions.isTryingToAccessViaPin';
              states: {};
            };
            complete: {
              targets:
                | 'makingInitialCheck'
                | 'errored'
                | 'isLoggedInAsAUser'
                | 'isTryingToAccessViaPin'
                | 'awaitingFirstPacketOfData'
                | 'complete'
                | 'isTryingToAccessViaPin.checkingForSessionIdInLocalStorage'
                | 'isTryingToAccessViaPin.checkingUserPin'
                | 'isTryingToAccessViaPin.errored'
                | 'isTryingToAccessViaPin.checksComplete'
                | '#mobileChatTabsNoTabOpen'
                | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                | '#mobileChatTabsCallTabOpen'
                | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                | '#mobileChatTabsCallTabOpen.showNotificationBadge';
              sources: 'RECEIVE_DATA';
              states: {};
            };
          };
        };
        processingData: {
          targets:
            | 'awaitingPermissions'
            | 'processingData'
            | 'creatingUserViewing'
            | 'waitingForSomeoneElseToLeave'
            | 'inViewerWaitingArea'
            | 'youDoNotHavePermissionToViewThisPage'
            | 'viewingHasEnded'
            | 'askingHostViewingEndingOptions'
            | 'inViewing'
            | 'awaitingPermissions.makingInitialCheck'
            | 'awaitingPermissions.errored'
            | 'awaitingPermissions.isLoggedInAsAUser'
            | 'awaitingPermissions.isTryingToAccessViaPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingForSessionIdInLocalStorage'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingUserPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.errored'
            | 'awaitingPermissions.isTryingToAccessViaPin.checksComplete'
            | 'awaitingPermissions.awaitingFirstPacketOfData'
            | 'awaitingPermissions.complete'
            | 'waitingForSomeoneElseToLeave.waiting'
            | 'waitingForSomeoneElseToLeave.canJoin'
            | 'waitingForSomeoneElseToLeave.joining'
            | 'inViewerWaitingArea.waiting'
            | 'inViewerWaitingArea.meetingIsReady'
            | 'inViewerWaitingArea.readyToJoin'
            | 'inViewing.changePropertyModal'
            | 'inViewing.changePropertyModal.open'
            | 'inViewing.changePropertyModal.closed'
            | 'inViewing.excessViewerWarning'
            | 'inViewing.excessViewerWarning.hasNotWarned'
            | 'inViewing.excessViewerWarning.hasWarned'
            | 'inViewing.chatTabs'
            | 'inViewing.chatTabs.chatTab'
            | 'inViewing.chatTabs.callTab'
            | 'inViewing.chatTabs.callTab.noNotificationBadge'
            | 'inViewing.chatTabs.callTab.showNotificationBadge'
            | 'inViewing.mobileChatTabs'
            | 'inViewing.mobileChatTabs.noTabOpen'
            | 'inViewing.mobileChatTabs.noTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.noTabOpen.showNotificationBadge'
            | 'inViewing.mobileChatTabs.chatTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.callTabOpen.showNotificationBadge'
            | 'inViewing.callStatus'
            | 'inViewing.callStatus.notInCall'
            | 'inViewing.callStatus.requestingTwilioAudioOptions'
            | 'inViewing.callStatus.showingInitialCallOptionsModal'
            | 'inViewing.callStatus.beginningCall'
            | 'inViewing.callStatus.inCall'
            | 'inViewing.callStatus.inCall.callOptionsModal'
            | 'inViewing.callStatus.inCall.callOptionsModal.closed'
            | 'inViewing.callStatus.inCall.callOptionsModal.open'
            | 'inViewing.callStatus.inCall.video'
            | 'inViewing.callStatus.inCall.video.checking'
            | 'inViewing.callStatus.inCall.video.noVideo'
            | 'inViewing.callStatus.inCall.video.showingVideoOptions'
            | 'inViewing.callStatus.inCall.video.video'
            | 'inViewing.callStatus.inCall.microphone'
            | 'inViewing.callStatus.inCall.microphone.checking'
            | 'inViewing.callStatus.inCall.microphone.muted'
            | 'inViewing.callStatus.inCall.microphone.unmuted'
            | 'inViewing.callStatus.callErrored'
            | '#mobileChatTabsNoTabOpen'
            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
            | '#mobileChatTabsCallTabOpen'
            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
          sources:
            | 'done.state.(machine).awaitingPermissions'
            | 'done.invoke.createUserViewing';
          states: {};
        };
        creatingUserViewing: {
          targets:
            | 'awaitingPermissions'
            | 'processingData'
            | 'creatingUserViewing'
            | 'waitingForSomeoneElseToLeave'
            | 'inViewerWaitingArea'
            | 'youDoNotHavePermissionToViewThisPage'
            | 'viewingHasEnded'
            | 'askingHostViewingEndingOptions'
            | 'inViewing'
            | 'awaitingPermissions.makingInitialCheck'
            | 'awaitingPermissions.errored'
            | 'awaitingPermissions.isLoggedInAsAUser'
            | 'awaitingPermissions.isTryingToAccessViaPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingForSessionIdInLocalStorage'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingUserPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.errored'
            | 'awaitingPermissions.isTryingToAccessViaPin.checksComplete'
            | 'awaitingPermissions.awaitingFirstPacketOfData'
            | 'awaitingPermissions.complete'
            | 'waitingForSomeoneElseToLeave.waiting'
            | 'waitingForSomeoneElseToLeave.canJoin'
            | 'waitingForSomeoneElseToLeave.joining'
            | 'inViewerWaitingArea.waiting'
            | 'inViewerWaitingArea.meetingIsReady'
            | 'inViewerWaitingArea.readyToJoin'
            | 'inViewing.changePropertyModal'
            | 'inViewing.changePropertyModal.open'
            | 'inViewing.changePropertyModal.closed'
            | 'inViewing.excessViewerWarning'
            | 'inViewing.excessViewerWarning.hasNotWarned'
            | 'inViewing.excessViewerWarning.hasWarned'
            | 'inViewing.chatTabs'
            | 'inViewing.chatTabs.chatTab'
            | 'inViewing.chatTabs.callTab'
            | 'inViewing.chatTabs.callTab.noNotificationBadge'
            | 'inViewing.chatTabs.callTab.showNotificationBadge'
            | 'inViewing.mobileChatTabs'
            | 'inViewing.mobileChatTabs.noTabOpen'
            | 'inViewing.mobileChatTabs.noTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.noTabOpen.showNotificationBadge'
            | 'inViewing.mobileChatTabs.chatTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.callTabOpen.showNotificationBadge'
            | 'inViewing.callStatus'
            | 'inViewing.callStatus.notInCall'
            | 'inViewing.callStatus.requestingTwilioAudioOptions'
            | 'inViewing.callStatus.showingInitialCallOptionsModal'
            | 'inViewing.callStatus.beginningCall'
            | 'inViewing.callStatus.inCall'
            | 'inViewing.callStatus.inCall.callOptionsModal'
            | 'inViewing.callStatus.inCall.callOptionsModal.closed'
            | 'inViewing.callStatus.inCall.callOptionsModal.open'
            | 'inViewing.callStatus.inCall.video'
            | 'inViewing.callStatus.inCall.video.checking'
            | 'inViewing.callStatus.inCall.video.noVideo'
            | 'inViewing.callStatus.inCall.video.showingVideoOptions'
            | 'inViewing.callStatus.inCall.video.video'
            | 'inViewing.callStatus.inCall.microphone'
            | 'inViewing.callStatus.inCall.microphone.checking'
            | 'inViewing.callStatus.inCall.microphone.muted'
            | 'inViewing.callStatus.inCall.microphone.unmuted'
            | 'inViewing.callStatus.callErrored'
            | '#mobileChatTabsNoTabOpen'
            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
            | '#mobileChatTabsCallTabOpen'
            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
          sources: 'done.state.(machine).awaitingPermissions';
          states: {};
        };
        waitingForSomeoneElseToLeave: {
          targets:
            | 'awaitingPermissions'
            | 'processingData'
            | 'creatingUserViewing'
            | 'waitingForSomeoneElseToLeave'
            | 'inViewerWaitingArea'
            | 'youDoNotHavePermissionToViewThisPage'
            | 'viewingHasEnded'
            | 'askingHostViewingEndingOptions'
            | 'inViewing'
            | 'awaitingPermissions.makingInitialCheck'
            | 'awaitingPermissions.errored'
            | 'awaitingPermissions.isLoggedInAsAUser'
            | 'awaitingPermissions.isTryingToAccessViaPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingForSessionIdInLocalStorage'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingUserPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.errored'
            | 'awaitingPermissions.isTryingToAccessViaPin.checksComplete'
            | 'awaitingPermissions.awaitingFirstPacketOfData'
            | 'awaitingPermissions.complete'
            | 'waitingForSomeoneElseToLeave.waiting'
            | 'waitingForSomeoneElseToLeave.canJoin'
            | 'waitingForSomeoneElseToLeave.joining'
            | 'inViewerWaitingArea.waiting'
            | 'inViewerWaitingArea.meetingIsReady'
            | 'inViewerWaitingArea.readyToJoin'
            | 'inViewing.changePropertyModal'
            | 'inViewing.changePropertyModal.open'
            | 'inViewing.changePropertyModal.closed'
            | 'inViewing.excessViewerWarning'
            | 'inViewing.excessViewerWarning.hasNotWarned'
            | 'inViewing.excessViewerWarning.hasWarned'
            | 'inViewing.chatTabs'
            | 'inViewing.chatTabs.chatTab'
            | 'inViewing.chatTabs.callTab'
            | 'inViewing.chatTabs.callTab.noNotificationBadge'
            | 'inViewing.chatTabs.callTab.showNotificationBadge'
            | 'inViewing.mobileChatTabs'
            | 'inViewing.mobileChatTabs.noTabOpen'
            | 'inViewing.mobileChatTabs.noTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.noTabOpen.showNotificationBadge'
            | 'inViewing.mobileChatTabs.chatTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.callTabOpen.showNotificationBadge'
            | 'inViewing.callStatus'
            | 'inViewing.callStatus.notInCall'
            | 'inViewing.callStatus.requestingTwilioAudioOptions'
            | 'inViewing.callStatus.showingInitialCallOptionsModal'
            | 'inViewing.callStatus.beginningCall'
            | 'inViewing.callStatus.inCall'
            | 'inViewing.callStatus.inCall.callOptionsModal'
            | 'inViewing.callStatus.inCall.callOptionsModal.closed'
            | 'inViewing.callStatus.inCall.callOptionsModal.open'
            | 'inViewing.callStatus.inCall.video'
            | 'inViewing.callStatus.inCall.video.checking'
            | 'inViewing.callStatus.inCall.video.noVideo'
            | 'inViewing.callStatus.inCall.video.showingVideoOptions'
            | 'inViewing.callStatus.inCall.video.video'
            | 'inViewing.callStatus.inCall.microphone'
            | 'inViewing.callStatus.inCall.microphone.checking'
            | 'inViewing.callStatus.inCall.microphone.muted'
            | 'inViewing.callStatus.inCall.microphone.unmuted'
            | 'inViewing.callStatus.callErrored'
            | '.waiting'
            | '.canJoin'
            | '.joining'
            | '#mobileChatTabsNoTabOpen'
            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
            | '#mobileChatTabsCallTabOpen'
            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
          sources: never;
          states: {
            waiting: {
              targets:
                | 'waiting'
                | 'canJoin'
                | 'joining'
                | '#mobileChatTabsNoTabOpen'
                | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                | '#mobileChatTabsCallTabOpen'
                | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                | '#mobileChatTabsCallTabOpen.showNotificationBadge';
              sources: never;
              states: {};
            };
            canJoin: {
              targets:
                | 'waiting'
                | 'canJoin'
                | 'joining'
                | '#mobileChatTabsNoTabOpen'
                | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                | '#mobileChatTabsCallTabOpen'
                | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                | '#mobileChatTabsCallTabOpen.showNotificationBadge';
              sources: 'RECEIVE_DATA';
              states: {};
            };
            joining: {
              targets:
                | 'waiting'
                | 'canJoin'
                | 'joining'
                | '#mobileChatTabsNoTabOpen'
                | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                | '#mobileChatTabsCallTabOpen'
                | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                | '#mobileChatTabsCallTabOpen.showNotificationBadge';
              sources: 'JOIN_VIEWING';
              states: {};
            };
          };
        };
        inViewerWaitingArea: {
          targets:
            | 'awaitingPermissions'
            | 'processingData'
            | 'creatingUserViewing'
            | 'waitingForSomeoneElseToLeave'
            | 'inViewerWaitingArea'
            | 'youDoNotHavePermissionToViewThisPage'
            | 'viewingHasEnded'
            | 'askingHostViewingEndingOptions'
            | 'inViewing'
            | 'awaitingPermissions.makingInitialCheck'
            | 'awaitingPermissions.errored'
            | 'awaitingPermissions.isLoggedInAsAUser'
            | 'awaitingPermissions.isTryingToAccessViaPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingForSessionIdInLocalStorage'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingUserPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.errored'
            | 'awaitingPermissions.isTryingToAccessViaPin.checksComplete'
            | 'awaitingPermissions.awaitingFirstPacketOfData'
            | 'awaitingPermissions.complete'
            | 'waitingForSomeoneElseToLeave.waiting'
            | 'waitingForSomeoneElseToLeave.canJoin'
            | 'waitingForSomeoneElseToLeave.joining'
            | 'inViewerWaitingArea.waiting'
            | 'inViewerWaitingArea.meetingIsReady'
            | 'inViewerWaitingArea.readyToJoin'
            | 'inViewing.changePropertyModal'
            | 'inViewing.changePropertyModal.open'
            | 'inViewing.changePropertyModal.closed'
            | 'inViewing.excessViewerWarning'
            | 'inViewing.excessViewerWarning.hasNotWarned'
            | 'inViewing.excessViewerWarning.hasWarned'
            | 'inViewing.chatTabs'
            | 'inViewing.chatTabs.chatTab'
            | 'inViewing.chatTabs.callTab'
            | 'inViewing.chatTabs.callTab.noNotificationBadge'
            | 'inViewing.chatTabs.callTab.showNotificationBadge'
            | 'inViewing.mobileChatTabs'
            | 'inViewing.mobileChatTabs.noTabOpen'
            | 'inViewing.mobileChatTabs.noTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.noTabOpen.showNotificationBadge'
            | 'inViewing.mobileChatTabs.chatTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.callTabOpen.showNotificationBadge'
            | 'inViewing.callStatus'
            | 'inViewing.callStatus.notInCall'
            | 'inViewing.callStatus.requestingTwilioAudioOptions'
            | 'inViewing.callStatus.showingInitialCallOptionsModal'
            | 'inViewing.callStatus.beginningCall'
            | 'inViewing.callStatus.inCall'
            | 'inViewing.callStatus.inCall.callOptionsModal'
            | 'inViewing.callStatus.inCall.callOptionsModal.closed'
            | 'inViewing.callStatus.inCall.callOptionsModal.open'
            | 'inViewing.callStatus.inCall.video'
            | 'inViewing.callStatus.inCall.video.checking'
            | 'inViewing.callStatus.inCall.video.noVideo'
            | 'inViewing.callStatus.inCall.video.showingVideoOptions'
            | 'inViewing.callStatus.inCall.video.video'
            | 'inViewing.callStatus.inCall.microphone'
            | 'inViewing.callStatus.inCall.microphone.checking'
            | 'inViewing.callStatus.inCall.microphone.muted'
            | 'inViewing.callStatus.inCall.microphone.unmuted'
            | 'inViewing.callStatus.callErrored'
            | '.waiting'
            | '.meetingIsReady'
            | '.readyToJoin'
            | '#mobileChatTabsNoTabOpen'
            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
            | '#mobileChatTabsCallTabOpen'
            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
          sources: never;
          states: {
            waiting: {
              targets:
                | 'waiting'
                | 'meetingIsReady'
                | 'readyToJoin'
                | '#mobileChatTabsNoTabOpen'
                | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                | '#mobileChatTabsCallTabOpen'
                | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                | '#mobileChatTabsCallTabOpen.showNotificationBadge';
              sources: never;
              states: {};
            };
            meetingIsReady: {
              targets:
                | 'waiting'
                | 'meetingIsReady'
                | 'readyToJoin'
                | '#mobileChatTabsNoTabOpen'
                | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                | '#mobileChatTabsCallTabOpen'
                | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                | '#mobileChatTabsCallTabOpen.showNotificationBadge';
              sources: 'REPORT_VIEWING_STARTED';
              states: {};
            };
            readyToJoin: {
              targets:
                | 'waiting'
                | 'meetingIsReady'
                | 'readyToJoin'
                | '#mobileChatTabsNoTabOpen'
                | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                | '#mobileChatTabsCallTabOpen'
                | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                | '#mobileChatTabsCallTabOpen.showNotificationBadge';
              sources: 'JOIN_VIEWING';
              states: {};
            };
          };
        };
        youDoNotHavePermissionToViewThisPage: {
          targets:
            | 'awaitingPermissions'
            | 'processingData'
            | 'creatingUserViewing'
            | 'waitingForSomeoneElseToLeave'
            | 'inViewerWaitingArea'
            | 'youDoNotHavePermissionToViewThisPage'
            | 'viewingHasEnded'
            | 'askingHostViewingEndingOptions'
            | 'inViewing'
            | 'awaitingPermissions.makingInitialCheck'
            | 'awaitingPermissions.errored'
            | 'awaitingPermissions.isLoggedInAsAUser'
            | 'awaitingPermissions.isTryingToAccessViaPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingForSessionIdInLocalStorage'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingUserPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.errored'
            | 'awaitingPermissions.isTryingToAccessViaPin.checksComplete'
            | 'awaitingPermissions.awaitingFirstPacketOfData'
            | 'awaitingPermissions.complete'
            | 'waitingForSomeoneElseToLeave.waiting'
            | 'waitingForSomeoneElseToLeave.canJoin'
            | 'waitingForSomeoneElseToLeave.joining'
            | 'inViewerWaitingArea.waiting'
            | 'inViewerWaitingArea.meetingIsReady'
            | 'inViewerWaitingArea.readyToJoin'
            | 'inViewing.changePropertyModal'
            | 'inViewing.changePropertyModal.open'
            | 'inViewing.changePropertyModal.closed'
            | 'inViewing.excessViewerWarning'
            | 'inViewing.excessViewerWarning.hasNotWarned'
            | 'inViewing.excessViewerWarning.hasWarned'
            | 'inViewing.chatTabs'
            | 'inViewing.chatTabs.chatTab'
            | 'inViewing.chatTabs.callTab'
            | 'inViewing.chatTabs.callTab.noNotificationBadge'
            | 'inViewing.chatTabs.callTab.showNotificationBadge'
            | 'inViewing.mobileChatTabs'
            | 'inViewing.mobileChatTabs.noTabOpen'
            | 'inViewing.mobileChatTabs.noTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.noTabOpen.showNotificationBadge'
            | 'inViewing.mobileChatTabs.chatTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.callTabOpen.showNotificationBadge'
            | 'inViewing.callStatus'
            | 'inViewing.callStatus.notInCall'
            | 'inViewing.callStatus.requestingTwilioAudioOptions'
            | 'inViewing.callStatus.showingInitialCallOptionsModal'
            | 'inViewing.callStatus.beginningCall'
            | 'inViewing.callStatus.inCall'
            | 'inViewing.callStatus.inCall.callOptionsModal'
            | 'inViewing.callStatus.inCall.callOptionsModal.closed'
            | 'inViewing.callStatus.inCall.callOptionsModal.open'
            | 'inViewing.callStatus.inCall.video'
            | 'inViewing.callStatus.inCall.video.checking'
            | 'inViewing.callStatus.inCall.video.noVideo'
            | 'inViewing.callStatus.inCall.video.showingVideoOptions'
            | 'inViewing.callStatus.inCall.video.video'
            | 'inViewing.callStatus.inCall.microphone'
            | 'inViewing.callStatus.inCall.microphone.checking'
            | 'inViewing.callStatus.inCall.microphone.muted'
            | 'inViewing.callStatus.inCall.microphone.unmuted'
            | 'inViewing.callStatus.callErrored'
            | '#mobileChatTabsNoTabOpen'
            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
            | '#mobileChatTabsCallTabOpen'
            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
          sources:
            | 'REPORT_NO_PERMISSION_TO_VIEW'
            | 'error.platform.createUserViewing';
          states: {};
        };
        viewingHasEnded: {
          targets:
            | 'awaitingPermissions'
            | 'processingData'
            | 'creatingUserViewing'
            | 'waitingForSomeoneElseToLeave'
            | 'inViewerWaitingArea'
            | 'youDoNotHavePermissionToViewThisPage'
            | 'viewingHasEnded'
            | 'askingHostViewingEndingOptions'
            | 'inViewing'
            | 'awaitingPermissions.makingInitialCheck'
            | 'awaitingPermissions.errored'
            | 'awaitingPermissions.isLoggedInAsAUser'
            | 'awaitingPermissions.isTryingToAccessViaPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingForSessionIdInLocalStorage'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingUserPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.errored'
            | 'awaitingPermissions.isTryingToAccessViaPin.checksComplete'
            | 'awaitingPermissions.awaitingFirstPacketOfData'
            | 'awaitingPermissions.complete'
            | 'waitingForSomeoneElseToLeave.waiting'
            | 'waitingForSomeoneElseToLeave.canJoin'
            | 'waitingForSomeoneElseToLeave.joining'
            | 'inViewerWaitingArea.waiting'
            | 'inViewerWaitingArea.meetingIsReady'
            | 'inViewerWaitingArea.readyToJoin'
            | 'inViewing.changePropertyModal'
            | 'inViewing.changePropertyModal.open'
            | 'inViewing.changePropertyModal.closed'
            | 'inViewing.excessViewerWarning'
            | 'inViewing.excessViewerWarning.hasNotWarned'
            | 'inViewing.excessViewerWarning.hasWarned'
            | 'inViewing.chatTabs'
            | 'inViewing.chatTabs.chatTab'
            | 'inViewing.chatTabs.callTab'
            | 'inViewing.chatTabs.callTab.noNotificationBadge'
            | 'inViewing.chatTabs.callTab.showNotificationBadge'
            | 'inViewing.mobileChatTabs'
            | 'inViewing.mobileChatTabs.noTabOpen'
            | 'inViewing.mobileChatTabs.noTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.noTabOpen.showNotificationBadge'
            | 'inViewing.mobileChatTabs.chatTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.callTabOpen.showNotificationBadge'
            | 'inViewing.callStatus'
            | 'inViewing.callStatus.notInCall'
            | 'inViewing.callStatus.requestingTwilioAudioOptions'
            | 'inViewing.callStatus.showingInitialCallOptionsModal'
            | 'inViewing.callStatus.beginningCall'
            | 'inViewing.callStatus.inCall'
            | 'inViewing.callStatus.inCall.callOptionsModal'
            | 'inViewing.callStatus.inCall.callOptionsModal.closed'
            | 'inViewing.callStatus.inCall.callOptionsModal.open'
            | 'inViewing.callStatus.inCall.video'
            | 'inViewing.callStatus.inCall.video.checking'
            | 'inViewing.callStatus.inCall.video.noVideo'
            | 'inViewing.callStatus.inCall.video.showingVideoOptions'
            | 'inViewing.callStatus.inCall.video.video'
            | 'inViewing.callStatus.inCall.microphone'
            | 'inViewing.callStatus.inCall.microphone.checking'
            | 'inViewing.callStatus.inCall.microphone.muted'
            | 'inViewing.callStatus.inCall.microphone.unmuted'
            | 'inViewing.callStatus.callErrored'
            | '#mobileChatTabsNoTabOpen'
            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
            | '#mobileChatTabsCallTabOpen'
            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
          sources: 'RECEIVE_DATA';
          states: {};
        };
        askingHostViewingEndingOptions: {
          targets:
            | 'awaitingPermissions'
            | 'processingData'
            | 'creatingUserViewing'
            | 'waitingForSomeoneElseToLeave'
            | 'inViewerWaitingArea'
            | 'youDoNotHavePermissionToViewThisPage'
            | 'viewingHasEnded'
            | 'askingHostViewingEndingOptions'
            | 'inViewing'
            | 'awaitingPermissions.makingInitialCheck'
            | 'awaitingPermissions.errored'
            | 'awaitingPermissions.isLoggedInAsAUser'
            | 'awaitingPermissions.isTryingToAccessViaPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingForSessionIdInLocalStorage'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingUserPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.errored'
            | 'awaitingPermissions.isTryingToAccessViaPin.checksComplete'
            | 'awaitingPermissions.awaitingFirstPacketOfData'
            | 'awaitingPermissions.complete'
            | 'waitingForSomeoneElseToLeave.waiting'
            | 'waitingForSomeoneElseToLeave.canJoin'
            | 'waitingForSomeoneElseToLeave.joining'
            | 'inViewerWaitingArea.waiting'
            | 'inViewerWaitingArea.meetingIsReady'
            | 'inViewerWaitingArea.readyToJoin'
            | 'inViewing.changePropertyModal'
            | 'inViewing.changePropertyModal.open'
            | 'inViewing.changePropertyModal.closed'
            | 'inViewing.excessViewerWarning'
            | 'inViewing.excessViewerWarning.hasNotWarned'
            | 'inViewing.excessViewerWarning.hasWarned'
            | 'inViewing.chatTabs'
            | 'inViewing.chatTabs.chatTab'
            | 'inViewing.chatTabs.callTab'
            | 'inViewing.chatTabs.callTab.noNotificationBadge'
            | 'inViewing.chatTabs.callTab.showNotificationBadge'
            | 'inViewing.mobileChatTabs'
            | 'inViewing.mobileChatTabs.noTabOpen'
            | 'inViewing.mobileChatTabs.noTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.noTabOpen.showNotificationBadge'
            | 'inViewing.mobileChatTabs.chatTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.callTabOpen.showNotificationBadge'
            | 'inViewing.callStatus'
            | 'inViewing.callStatus.notInCall'
            | 'inViewing.callStatus.requestingTwilioAudioOptions'
            | 'inViewing.callStatus.showingInitialCallOptionsModal'
            | 'inViewing.callStatus.beginningCall'
            | 'inViewing.callStatus.inCall'
            | 'inViewing.callStatus.inCall.callOptionsModal'
            | 'inViewing.callStatus.inCall.callOptionsModal.closed'
            | 'inViewing.callStatus.inCall.callOptionsModal.open'
            | 'inViewing.callStatus.inCall.video'
            | 'inViewing.callStatus.inCall.video.checking'
            | 'inViewing.callStatus.inCall.video.noVideo'
            | 'inViewing.callStatus.inCall.video.showingVideoOptions'
            | 'inViewing.callStatus.inCall.video.video'
            | 'inViewing.callStatus.inCall.microphone'
            | 'inViewing.callStatus.inCall.microphone.checking'
            | 'inViewing.callStatus.inCall.microphone.muted'
            | 'inViewing.callStatus.inCall.microphone.unmuted'
            | 'inViewing.callStatus.callErrored'
            | '#mobileChatTabsNoTabOpen'
            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
            | '#mobileChatTabsCallTabOpen'
            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
          sources: 'END_CALL';
          states: {};
        };
        inViewing: {
          targets:
            | 'awaitingPermissions'
            | 'processingData'
            | 'creatingUserViewing'
            | 'waitingForSomeoneElseToLeave'
            | 'inViewerWaitingArea'
            | 'youDoNotHavePermissionToViewThisPage'
            | 'viewingHasEnded'
            | 'askingHostViewingEndingOptions'
            | 'inViewing'
            | 'awaitingPermissions.makingInitialCheck'
            | 'awaitingPermissions.errored'
            | 'awaitingPermissions.isLoggedInAsAUser'
            | 'awaitingPermissions.isTryingToAccessViaPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingForSessionIdInLocalStorage'
            | 'awaitingPermissions.isTryingToAccessViaPin.checkingUserPin'
            | 'awaitingPermissions.isTryingToAccessViaPin.errored'
            | 'awaitingPermissions.isTryingToAccessViaPin.checksComplete'
            | 'awaitingPermissions.awaitingFirstPacketOfData'
            | 'awaitingPermissions.complete'
            | 'waitingForSomeoneElseToLeave.waiting'
            | 'waitingForSomeoneElseToLeave.canJoin'
            | 'waitingForSomeoneElseToLeave.joining'
            | 'inViewerWaitingArea.waiting'
            | 'inViewerWaitingArea.meetingIsReady'
            | 'inViewerWaitingArea.readyToJoin'
            | 'inViewing.changePropertyModal'
            | 'inViewing.changePropertyModal.open'
            | 'inViewing.changePropertyModal.closed'
            | 'inViewing.excessViewerWarning'
            | 'inViewing.excessViewerWarning.hasNotWarned'
            | 'inViewing.excessViewerWarning.hasWarned'
            | 'inViewing.chatTabs'
            | 'inViewing.chatTabs.chatTab'
            | 'inViewing.chatTabs.callTab'
            | 'inViewing.chatTabs.callTab.noNotificationBadge'
            | 'inViewing.chatTabs.callTab.showNotificationBadge'
            | 'inViewing.mobileChatTabs'
            | 'inViewing.mobileChatTabs.noTabOpen'
            | 'inViewing.mobileChatTabs.noTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.noTabOpen.showNotificationBadge'
            | 'inViewing.mobileChatTabs.chatTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen'
            | 'inViewing.mobileChatTabs.callTabOpen.noNotificationBadge'
            | 'inViewing.mobileChatTabs.callTabOpen.showNotificationBadge'
            | 'inViewing.callStatus'
            | 'inViewing.callStatus.notInCall'
            | 'inViewing.callStatus.requestingTwilioAudioOptions'
            | 'inViewing.callStatus.showingInitialCallOptionsModal'
            | 'inViewing.callStatus.beginningCall'
            | 'inViewing.callStatus.inCall'
            | 'inViewing.callStatus.inCall.callOptionsModal'
            | 'inViewing.callStatus.inCall.callOptionsModal.closed'
            | 'inViewing.callStatus.inCall.callOptionsModal.open'
            | 'inViewing.callStatus.inCall.video'
            | 'inViewing.callStatus.inCall.video.checking'
            | 'inViewing.callStatus.inCall.video.noVideo'
            | 'inViewing.callStatus.inCall.video.showingVideoOptions'
            | 'inViewing.callStatus.inCall.video.video'
            | 'inViewing.callStatus.inCall.microphone'
            | 'inViewing.callStatus.inCall.microphone.checking'
            | 'inViewing.callStatus.inCall.microphone.muted'
            | 'inViewing.callStatus.inCall.microphone.unmuted'
            | 'inViewing.callStatus.callErrored'
            | '.changePropertyModal'
            | '.excessViewerWarning'
            | '.chatTabs'
            | '.mobileChatTabs'
            | '.callStatus'
            | '#mobileChatTabsNoTabOpen'
            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
            | '#mobileChatTabsCallTabOpen'
            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
          sources:
            | 'done.state.(machine).waitingForSomeoneElseToLeave'
            | 'done.state.(machine).inViewerWaitingArea';
          states: {
            changePropertyModal: {
              targets:
                | 'changePropertyModal'
                | 'excessViewerWarning'
                | 'chatTabs'
                | 'mobileChatTabs'
                | 'callStatus'
                | 'changePropertyModal.open'
                | 'changePropertyModal.closed'
                | 'excessViewerWarning.hasNotWarned'
                | 'excessViewerWarning.hasWarned'
                | 'chatTabs.chatTab'
                | 'chatTabs.callTab'
                | 'chatTabs.callTab.noNotificationBadge'
                | 'chatTabs.callTab.showNotificationBadge'
                | 'mobileChatTabs.noTabOpen'
                | 'mobileChatTabs.noTabOpen.noNotificationBadge'
                | 'mobileChatTabs.noTabOpen.showNotificationBadge'
                | 'mobileChatTabs.chatTabOpen'
                | 'mobileChatTabs.callTabOpen'
                | 'mobileChatTabs.callTabOpen.noNotificationBadge'
                | 'mobileChatTabs.callTabOpen.showNotificationBadge'
                | 'callStatus.notInCall'
                | 'callStatus.requestingTwilioAudioOptions'
                | 'callStatus.showingInitialCallOptionsModal'
                | 'callStatus.beginningCall'
                | 'callStatus.inCall'
                | 'callStatus.inCall.callOptionsModal'
                | 'callStatus.inCall.callOptionsModal.closed'
                | 'callStatus.inCall.callOptionsModal.open'
                | 'callStatus.inCall.video'
                | 'callStatus.inCall.video.checking'
                | 'callStatus.inCall.video.noVideo'
                | 'callStatus.inCall.video.showingVideoOptions'
                | 'callStatus.inCall.video.video'
                | 'callStatus.inCall.microphone'
                | 'callStatus.inCall.microphone.checking'
                | 'callStatus.inCall.microphone.muted'
                | 'callStatus.inCall.microphone.unmuted'
                | 'callStatus.callErrored'
                | '.open'
                | '.closed'
                | '#mobileChatTabsNoTabOpen'
                | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                | '#mobileChatTabsCallTabOpen'
                | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                | '#mobileChatTabsCallTabOpen.showNotificationBadge';
              sources: never;
              states: {
                open: {
                  targets:
                    | 'open'
                    | 'closed'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources: 'OPEN_PROPERTY_MODAL';
                  states: {};
                };
                closed: {
                  targets:
                    | 'open'
                    | 'closed'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources: 'CLOSE_PROPERTY_MODAL';
                  states: {};
                };
              };
            };
            excessViewerWarning: {
              targets:
                | 'changePropertyModal'
                | 'excessViewerWarning'
                | 'chatTabs'
                | 'mobileChatTabs'
                | 'callStatus'
                | 'changePropertyModal.open'
                | 'changePropertyModal.closed'
                | 'excessViewerWarning.hasNotWarned'
                | 'excessViewerWarning.hasWarned'
                | 'chatTabs.chatTab'
                | 'chatTabs.callTab'
                | 'chatTabs.callTab.noNotificationBadge'
                | 'chatTabs.callTab.showNotificationBadge'
                | 'mobileChatTabs.noTabOpen'
                | 'mobileChatTabs.noTabOpen.noNotificationBadge'
                | 'mobileChatTabs.noTabOpen.showNotificationBadge'
                | 'mobileChatTabs.chatTabOpen'
                | 'mobileChatTabs.callTabOpen'
                | 'mobileChatTabs.callTabOpen.noNotificationBadge'
                | 'mobileChatTabs.callTabOpen.showNotificationBadge'
                | 'callStatus.notInCall'
                | 'callStatus.requestingTwilioAudioOptions'
                | 'callStatus.showingInitialCallOptionsModal'
                | 'callStatus.beginningCall'
                | 'callStatus.inCall'
                | 'callStatus.inCall.callOptionsModal'
                | 'callStatus.inCall.callOptionsModal.closed'
                | 'callStatus.inCall.callOptionsModal.open'
                | 'callStatus.inCall.video'
                | 'callStatus.inCall.video.checking'
                | 'callStatus.inCall.video.noVideo'
                | 'callStatus.inCall.video.showingVideoOptions'
                | 'callStatus.inCall.video.video'
                | 'callStatus.inCall.microphone'
                | 'callStatus.inCall.microphone.checking'
                | 'callStatus.inCall.microphone.muted'
                | 'callStatus.inCall.microphone.unmuted'
                | 'callStatus.callErrored'
                | '.hasNotWarned'
                | '.hasWarned'
                | '#mobileChatTabsNoTabOpen'
                | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                | '#mobileChatTabsCallTabOpen'
                | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                | '#mobileChatTabsCallTabOpen.showNotificationBadge';
              sources: never;
              states: {
                hasNotWarned: {
                  targets:
                    | 'hasNotWarned'
                    | 'hasWarned'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources: never;
                  states: {};
                };
                hasWarned: {
                  targets:
                    | 'hasNotWarned'
                    | 'hasWarned'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources: never;
                  states: {};
                };
              };
            };
            chatTabs: {
              targets:
                | 'changePropertyModal'
                | 'excessViewerWarning'
                | 'chatTabs'
                | 'mobileChatTabs'
                | 'callStatus'
                | 'changePropertyModal.open'
                | 'changePropertyModal.closed'
                | 'excessViewerWarning.hasNotWarned'
                | 'excessViewerWarning.hasWarned'
                | 'chatTabs.chatTab'
                | 'chatTabs.callTab'
                | 'chatTabs.callTab.noNotificationBadge'
                | 'chatTabs.callTab.showNotificationBadge'
                | 'mobileChatTabs.noTabOpen'
                | 'mobileChatTabs.noTabOpen.noNotificationBadge'
                | 'mobileChatTabs.noTabOpen.showNotificationBadge'
                | 'mobileChatTabs.chatTabOpen'
                | 'mobileChatTabs.callTabOpen'
                | 'mobileChatTabs.callTabOpen.noNotificationBadge'
                | 'mobileChatTabs.callTabOpen.showNotificationBadge'
                | 'callStatus.notInCall'
                | 'callStatus.requestingTwilioAudioOptions'
                | 'callStatus.showingInitialCallOptionsModal'
                | 'callStatus.beginningCall'
                | 'callStatus.inCall'
                | 'callStatus.inCall.callOptionsModal'
                | 'callStatus.inCall.callOptionsModal.closed'
                | 'callStatus.inCall.callOptionsModal.open'
                | 'callStatus.inCall.video'
                | 'callStatus.inCall.video.checking'
                | 'callStatus.inCall.video.noVideo'
                | 'callStatus.inCall.video.showingVideoOptions'
                | 'callStatus.inCall.video.video'
                | 'callStatus.inCall.microphone'
                | 'callStatus.inCall.microphone.checking'
                | 'callStatus.inCall.microphone.muted'
                | 'callStatus.inCall.microphone.unmuted'
                | 'callStatus.callErrored'
                | '.chatTab'
                | '.callTab'
                | '#mobileChatTabsNoTabOpen'
                | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                | '#mobileChatTabsCallTabOpen'
                | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                | '#mobileChatTabsCallTabOpen.showNotificationBadge';
              sources: never;
              states: {
                chatTab: {
                  targets:
                    | 'chatTab'
                    | 'callTab'
                    | 'callTab.noNotificationBadge'
                    | 'callTab.showNotificationBadge'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources: 'PRESS_CHAT_TAB';
                  states: {};
                };
                callTab: {
                  targets:
                    | 'chatTab'
                    | 'callTab'
                    | 'callTab.noNotificationBadge'
                    | 'callTab.showNotificationBadge'
                    | '.noNotificationBadge'
                    | '.showNotificationBadge'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources: 'PRESS_CALL_TAB';
                  states: {
                    noNotificationBadge: {
                      targets:
                        | 'noNotificationBadge'
                        | 'showNotificationBadge'
                        | '#mobileChatTabsNoTabOpen'
                        | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                        | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                        | '#mobileChatTabsCallTabOpen'
                        | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                        | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                      sources: never;
                      states: {};
                    };
                    showNotificationBadge: {
                      targets:
                        | 'noNotificationBadge'
                        | 'showNotificationBadge'
                        | '#mobileChatTabsNoTabOpen'
                        | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                        | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                        | '#mobileChatTabsCallTabOpen'
                        | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                        | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                      sources: 'RECEIVE_NEW_MESSAGES';
                      states: {};
                    };
                  };
                };
              };
            };
            mobileChatTabs: {
              targets:
                | 'changePropertyModal'
                | 'excessViewerWarning'
                | 'chatTabs'
                | 'mobileChatTabs'
                | 'callStatus'
                | 'changePropertyModal.open'
                | 'changePropertyModal.closed'
                | 'excessViewerWarning.hasNotWarned'
                | 'excessViewerWarning.hasWarned'
                | 'chatTabs.chatTab'
                | 'chatTabs.callTab'
                | 'chatTabs.callTab.noNotificationBadge'
                | 'chatTabs.callTab.showNotificationBadge'
                | 'mobileChatTabs.noTabOpen'
                | 'mobileChatTabs.noTabOpen.noNotificationBadge'
                | 'mobileChatTabs.noTabOpen.showNotificationBadge'
                | 'mobileChatTabs.chatTabOpen'
                | 'mobileChatTabs.callTabOpen'
                | 'mobileChatTabs.callTabOpen.noNotificationBadge'
                | 'mobileChatTabs.callTabOpen.showNotificationBadge'
                | 'callStatus.notInCall'
                | 'callStatus.requestingTwilioAudioOptions'
                | 'callStatus.showingInitialCallOptionsModal'
                | 'callStatus.beginningCall'
                | 'callStatus.inCall'
                | 'callStatus.inCall.callOptionsModal'
                | 'callStatus.inCall.callOptionsModal.closed'
                | 'callStatus.inCall.callOptionsModal.open'
                | 'callStatus.inCall.video'
                | 'callStatus.inCall.video.checking'
                | 'callStatus.inCall.video.noVideo'
                | 'callStatus.inCall.video.showingVideoOptions'
                | 'callStatus.inCall.video.video'
                | 'callStatus.inCall.microphone'
                | 'callStatus.inCall.microphone.checking'
                | 'callStatus.inCall.microphone.muted'
                | 'callStatus.inCall.microphone.unmuted'
                | 'callStatus.callErrored'
                | '.noTabOpen'
                | '.chatTabOpen'
                | '.callTabOpen'
                | '#mobileChatTabsNoTabOpen'
                | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                | '#mobileChatTabsCallTabOpen'
                | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                | '#mobileChatTabsCallTabOpen.showNotificationBadge';
              sources: never;
              states: {
                noTabOpen: {
                  targets:
                    | 'noTabOpen'
                    | 'chatTabOpen'
                    | 'callTabOpen'
                    | 'noTabOpen.noNotificationBadge'
                    | 'noTabOpen.showNotificationBadge'
                    | 'callTabOpen.noNotificationBadge'
                    | 'callTabOpen.showNotificationBadge'
                    | '.noNotificationBadge'
                    | '.showNotificationBadge'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources: 'PRESS_CHAT_TAB';
                  states: {
                    noNotificationBadge: {
                      targets:
                        | 'noNotificationBadge'
                        | 'showNotificationBadge'
                        | '#mobileChatTabsNoTabOpen'
                        | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                        | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                        | '#mobileChatTabsCallTabOpen'
                        | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                        | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                      sources: 'PRESS_CALL_TAB';
                      states: {};
                    };
                    showNotificationBadge: {
                      targets:
                        | 'noNotificationBadge'
                        | 'showNotificationBadge'
                        | '#mobileChatTabsNoTabOpen'
                        | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                        | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                        | '#mobileChatTabsCallTabOpen'
                        | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                        | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                      sources: 'RECEIVE_NEW_MESSAGES' | 'PRESS_CALL_TAB';
                      states: {};
                    };
                  };
                };
                chatTabOpen: {
                  targets:
                    | 'noTabOpen'
                    | 'chatTabOpen'
                    | 'callTabOpen'
                    | 'noTabOpen.noNotificationBadge'
                    | 'noTabOpen.showNotificationBadge'
                    | 'callTabOpen.noNotificationBadge'
                    | 'callTabOpen.showNotificationBadge'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources: 'PRESS_CHAT_TAB';
                  states: {};
                };
                callTabOpen: {
                  targets:
                    | 'noTabOpen'
                    | 'chatTabOpen'
                    | 'callTabOpen'
                    | 'noTabOpen.noNotificationBadge'
                    | 'noTabOpen.showNotificationBadge'
                    | 'callTabOpen.noNotificationBadge'
                    | 'callTabOpen.showNotificationBadge'
                    | '.noNotificationBadge'
                    | '.showNotificationBadge'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources: 'PRESS_CALL_TAB';
                  states: {
                    noNotificationBadge: {
                      targets:
                        | 'noNotificationBadge'
                        | 'showNotificationBadge'
                        | '#mobileChatTabsNoTabOpen'
                        | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                        | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                        | '#mobileChatTabsCallTabOpen'
                        | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                        | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                      sources: 'PRESS_CALL_TAB';
                      states: {};
                    };
                    showNotificationBadge: {
                      targets:
                        | 'noNotificationBadge'
                        | 'showNotificationBadge'
                        | '#mobileChatTabsNoTabOpen'
                        | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                        | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                        | '#mobileChatTabsCallTabOpen'
                        | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                        | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                      sources: 'PRESS_CALL_TAB' | 'RECEIVE_NEW_MESSAGES';
                      states: {};
                    };
                  };
                };
              };
            };
            callStatus: {
              targets:
                | 'changePropertyModal'
                | 'excessViewerWarning'
                | 'chatTabs'
                | 'mobileChatTabs'
                | 'callStatus'
                | 'changePropertyModal.open'
                | 'changePropertyModal.closed'
                | 'excessViewerWarning.hasNotWarned'
                | 'excessViewerWarning.hasWarned'
                | 'chatTabs.chatTab'
                | 'chatTabs.callTab'
                | 'chatTabs.callTab.noNotificationBadge'
                | 'chatTabs.callTab.showNotificationBadge'
                | 'mobileChatTabs.noTabOpen'
                | 'mobileChatTabs.noTabOpen.noNotificationBadge'
                | 'mobileChatTabs.noTabOpen.showNotificationBadge'
                | 'mobileChatTabs.chatTabOpen'
                | 'mobileChatTabs.callTabOpen'
                | 'mobileChatTabs.callTabOpen.noNotificationBadge'
                | 'mobileChatTabs.callTabOpen.showNotificationBadge'
                | 'callStatus.notInCall'
                | 'callStatus.requestingTwilioAudioOptions'
                | 'callStatus.showingInitialCallOptionsModal'
                | 'callStatus.beginningCall'
                | 'callStatus.inCall'
                | 'callStatus.inCall.callOptionsModal'
                | 'callStatus.inCall.callOptionsModal.closed'
                | 'callStatus.inCall.callOptionsModal.open'
                | 'callStatus.inCall.video'
                | 'callStatus.inCall.video.checking'
                | 'callStatus.inCall.video.noVideo'
                | 'callStatus.inCall.video.showingVideoOptions'
                | 'callStatus.inCall.video.video'
                | 'callStatus.inCall.microphone'
                | 'callStatus.inCall.microphone.checking'
                | 'callStatus.inCall.microphone.muted'
                | 'callStatus.inCall.microphone.unmuted'
                | 'callStatus.callErrored'
                | '.notInCall'
                | '.requestingTwilioAudioOptions'
                | '.showingInitialCallOptionsModal'
                | '.beginningCall'
                | '.inCall'
                | '.callErrored'
                | '#mobileChatTabsNoTabOpen'
                | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                | '#mobileChatTabsCallTabOpen'
                | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                | '#mobileChatTabsCallTabOpen.showNotificationBadge';
              sources: never;
              states: {
                notInCall: {
                  targets:
                    | 'notInCall'
                    | 'requestingTwilioAudioOptions'
                    | 'showingInitialCallOptionsModal'
                    | 'beginningCall'
                    | 'inCall'
                    | 'callErrored'
                    | 'inCall.callOptionsModal'
                    | 'inCall.callOptionsModal.closed'
                    | 'inCall.callOptionsModal.open'
                    | 'inCall.video'
                    | 'inCall.video.checking'
                    | 'inCall.video.noVideo'
                    | 'inCall.video.showingVideoOptions'
                    | 'inCall.video.video'
                    | 'inCall.microphone'
                    | 'inCall.microphone.checking'
                    | 'inCall.microphone.muted'
                    | 'inCall.microphone.unmuted'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources: 'REFUSE_TO_JOIN_CALL';
                  states: {};
                };
                requestingTwilioAudioOptions: {
                  targets:
                    | 'notInCall'
                    | 'requestingTwilioAudioOptions'
                    | 'showingInitialCallOptionsModal'
                    | 'beginningCall'
                    | 'inCall'
                    | 'callErrored'
                    | 'inCall.callOptionsModal'
                    | 'inCall.callOptionsModal.closed'
                    | 'inCall.callOptionsModal.open'
                    | 'inCall.video'
                    | 'inCall.video.checking'
                    | 'inCall.video.noVideo'
                    | 'inCall.video.showingVideoOptions'
                    | 'inCall.video.video'
                    | 'inCall.microphone'
                    | 'inCall.microphone.checking'
                    | 'inCall.microphone.muted'
                    | 'inCall.microphone.unmuted'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources: 'JOIN_CALL';
                  states: {};
                };
                showingInitialCallOptionsModal: {
                  targets:
                    | 'notInCall'
                    | 'requestingTwilioAudioOptions'
                    | 'showingInitialCallOptionsModal'
                    | 'beginningCall'
                    | 'inCall'
                    | 'callErrored'
                    | 'inCall.callOptionsModal'
                    | 'inCall.callOptionsModal.closed'
                    | 'inCall.callOptionsModal.open'
                    | 'inCall.video'
                    | 'inCall.video.checking'
                    | 'inCall.video.noVideo'
                    | 'inCall.video.showingVideoOptions'
                    | 'inCall.video.video'
                    | 'inCall.microphone'
                    | 'inCall.microphone.checking'
                    | 'inCall.microphone.muted'
                    | 'inCall.microphone.unmuted'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources: 'done.invoke.requestTwilioAudioOptions';
                  states: {};
                };
                beginningCall: {
                  targets:
                    | 'notInCall'
                    | 'requestingTwilioAudioOptions'
                    | 'showingInitialCallOptionsModal'
                    | 'beginningCall'
                    | 'inCall'
                    | 'callErrored'
                    | 'inCall.callOptionsModal'
                    | 'inCall.callOptionsModal.closed'
                    | 'inCall.callOptionsModal.open'
                    | 'inCall.video'
                    | 'inCall.video.checking'
                    | 'inCall.video.noVideo'
                    | 'inCall.video.showingVideoOptions'
                    | 'inCall.video.video'
                    | 'inCall.microphone'
                    | 'inCall.microphone.checking'
                    | 'inCall.microphone.muted'
                    | 'inCall.microphone.unmuted'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources: 'BEGIN_CALL' | 'BEGIN_CALL_MUTED';
                  states: {};
                };
                inCall: {
                  targets:
                    | 'notInCall'
                    | 'requestingTwilioAudioOptions'
                    | 'showingInitialCallOptionsModal'
                    | 'beginningCall'
                    | 'inCall'
                    | 'callErrored'
                    | 'inCall.callOptionsModal'
                    | 'inCall.callOptionsModal.closed'
                    | 'inCall.callOptionsModal.open'
                    | 'inCall.video'
                    | 'inCall.video.checking'
                    | 'inCall.video.noVideo'
                    | 'inCall.video.showingVideoOptions'
                    | 'inCall.video.video'
                    | 'inCall.microphone'
                    | 'inCall.microphone.checking'
                    | 'inCall.microphone.muted'
                    | 'inCall.microphone.unmuted'
                    | '.callOptionsModal'
                    | '.video'
                    | '.microphone'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources: 'done.invoke.joiningTwilioCall';
                  states: {
                    callOptionsModal: {
                      targets:
                        | 'callOptionsModal'
                        | 'video'
                        | 'microphone'
                        | 'callOptionsModal.closed'
                        | 'callOptionsModal.open'
                        | 'video.checking'
                        | 'video.noVideo'
                        | 'video.showingVideoOptions'
                        | 'video.video'
                        | 'microphone.checking'
                        | 'microphone.muted'
                        | 'microphone.unmuted'
                        | '.closed'
                        | '.open'
                        | '#mobileChatTabsNoTabOpen'
                        | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                        | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                        | '#mobileChatTabsCallTabOpen'
                        | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                        | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                      sources: never;
                      states: {
                        closed: {
                          targets:
                            | 'closed'
                            | 'open'
                            | '#mobileChatTabsNoTabOpen'
                            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                            | '#mobileChatTabsCallTabOpen'
                            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                          sources: 'CLOSE_CALL_OPTIONS_MODAL';
                          states: {};
                        };
                        open: {
                          targets:
                            | 'closed'
                            | 'open'
                            | '#mobileChatTabsNoTabOpen'
                            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                            | '#mobileChatTabsCallTabOpen'
                            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                          sources: 'OPEN_CALL_OPTIONS_MODAL';
                          states: {};
                        };
                      };
                    };
                    video: {
                      targets:
                        | 'callOptionsModal'
                        | 'video'
                        | 'microphone'
                        | 'callOptionsModal.closed'
                        | 'callOptionsModal.open'
                        | 'video.checking'
                        | 'video.noVideo'
                        | 'video.showingVideoOptions'
                        | 'video.video'
                        | 'microphone.checking'
                        | 'microphone.muted'
                        | 'microphone.unmuted'
                        | '.checking'
                        | '.noVideo'
                        | '.showingVideoOptions'
                        | '.video'
                        | '#mobileChatTabsNoTabOpen'
                        | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                        | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                        | '#mobileChatTabsCallTabOpen'
                        | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                        | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                      sources: never;
                      states: {
                        checking: {
                          targets:
                            | 'checking'
                            | 'noVideo'
                            | 'showingVideoOptions'
                            | 'video'
                            | '#mobileChatTabsNoTabOpen'
                            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                            | '#mobileChatTabsCallTabOpen'
                            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                          sources: never;
                          states: {};
                        };
                        noVideo: {
                          targets:
                            | 'checking'
                            | 'noVideo'
                            | 'showingVideoOptions'
                            | 'video'
                            | '#mobileChatTabsNoTabOpen'
                            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                            | '#mobileChatTabsCallTabOpen'
                            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                          sources: 'CANCEL_VIDEO_OPTIONS_MODAL' | 'HIDE_VIDEO';
                          states: {};
                        };
                        showingVideoOptions: {
                          targets:
                            | 'checking'
                            | 'noVideo'
                            | 'showingVideoOptions'
                            | 'video'
                            | '#mobileChatTabsNoTabOpen'
                            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                            | '#mobileChatTabsCallTabOpen'
                            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                          sources: 'TURN_ON_VIDEO';
                          states: {};
                        };
                        video: {
                          targets:
                            | 'checking'
                            | 'noVideo'
                            | 'showingVideoOptions'
                            | 'video'
                            | '#mobileChatTabsNoTabOpen'
                            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                            | '#mobileChatTabsCallTabOpen'
                            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                          sources: 'CONFIRM_VIDEO_OPTION';
                          states: {};
                        };
                      };
                    };
                    microphone: {
                      targets:
                        | 'callOptionsModal'
                        | 'video'
                        | 'microphone'
                        | 'callOptionsModal.closed'
                        | 'callOptionsModal.open'
                        | 'video.checking'
                        | 'video.noVideo'
                        | 'video.showingVideoOptions'
                        | 'video.video'
                        | 'microphone.checking'
                        | 'microphone.muted'
                        | 'microphone.unmuted'
                        | '.checking'
                        | '.muted'
                        | '.unmuted'
                        | '#mobileChatTabsNoTabOpen'
                        | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                        | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                        | '#mobileChatTabsCallTabOpen'
                        | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                        | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                      sources: never;
                      states: {
                        checking: {
                          targets:
                            | 'checking'
                            | 'muted'
                            | 'unmuted'
                            | '#mobileChatTabsNoTabOpen'
                            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                            | '#mobileChatTabsCallTabOpen'
                            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                          sources: never;
                          states: {};
                        };
                        muted: {
                          targets:
                            | 'checking'
                            | 'muted'
                            | 'unmuted'
                            | '#mobileChatTabsNoTabOpen'
                            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                            | '#mobileChatTabsCallTabOpen'
                            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                          sources: 'TOGGLE_MUTE' | 'MUTE';
                          states: {};
                        };
                        unmuted: {
                          targets:
                            | 'checking'
                            | 'muted'
                            | 'unmuted'
                            | '#mobileChatTabsNoTabOpen'
                            | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                            | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                            | '#mobileChatTabsCallTabOpen'
                            | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                            | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                          sources: 'TOGGLE_MUTE' | 'UNMUTE';
                          states: {};
                        };
                      };
                    };
                  };
                };
                callErrored: {
                  targets:
                    | 'notInCall'
                    | 'requestingTwilioAudioOptions'
                    | 'showingInitialCallOptionsModal'
                    | 'beginningCall'
                    | 'inCall'
                    | 'callErrored'
                    | 'inCall.callOptionsModal'
                    | 'inCall.callOptionsModal.closed'
                    | 'inCall.callOptionsModal.open'
                    | 'inCall.video'
                    | 'inCall.video.checking'
                    | 'inCall.video.noVideo'
                    | 'inCall.video.showingVideoOptions'
                    | 'inCall.video.video'
                    | 'inCall.microphone'
                    | 'inCall.microphone.checking'
                    | 'inCall.microphone.muted'
                    | 'inCall.microphone.unmuted'
                    | '#mobileChatTabsNoTabOpen'
                    | '#mobileChatTabsNoTabOpen.noNotificationBadge'
                    | '#mobileChatTabsNoTabOpen.showNotificationBadge'
                    | '#mobileChatTabsCallTabOpen'
                    | '#mobileChatTabsCallTabOpen.noNotificationBadge'
                    | '#mobileChatTabsCallTabOpen.showNotificationBadge';
                  sources:
                    | 'error.platform.requestTwilioAudioOptions'
                    | 'error.platform.joiningTwilioCall';
                  states: {};
                };
              };
            };
          };
        };
      };
    };
  }

  export interface RegisteredMachinesMap<TContext, TEvent extends EventObject> {
    addUser: AddUserStateMachine<TContext, TEvent, 'addUser'>;
    beenClickedMachine: BeenClickedMachineStateMachine<
      TContext,
      TEvent,
      'beenClickedMachine'
    >;
    matterportDemoMachine: MatterportDemoMachineStateMachine<
      TContext,
      TEvent,
      'matterportDemoMachine'
    >;
  }

  /** Utility types */

  export type InvokeConfig<
    TContext,
    TEvent extends EventObject,
    TSubState extends SubState
  > = {
    /**
     * The unique identifier for the invoked machine. If not specified, this
     * will be the machine's own `id`, or the URL (from `src`).
     */
    id?: string;
    /**
     * The source of the machine to be invoked, or the machine itself.
     */
    src:
      | string
      | StateMachine<any, any, any>
      | InvokeCreator<TContext, TEvent, any>;
    /**
     * If `true`, events sent to the parent service will be forwarded to the invoked service.
     *
     * Default: `false`
     */
    autoForward?: boolean;
    /**
     * @deprecated
     *
     *  Use `autoForward` property instead of `forward`. Support for `forward` will get removed in the future.
     */
    forward?: boolean;
    /**
     * Data from the parent machine's context to set as the (partial or full) context
     * for the invoked child machine.
     *
     * Data should be mapped to match the child machine's context shape.
     */
    data?:
      | Mapper<TContext, TEvent, any>
      | PropertyMapper<TContext, TEvent, any>;
    /**
     * The transition to take upon the invoked child machine reaching its final top-level state.
     */
    onDone?:
      | TSubState['targets']
      | SingleOrArray<TransitionConfig<TContext, DoneEventObject, TSubState>>;
    /**
     * The transition to take upon the invoked child machine sending an error event.
     */
    onError?:
      | TSubState['targets']
      | SingleOrArray<
          TransitionConfig<TContext, ErrorPlatformEvent, TSubState>
        >;
  };

  export type RegisteredMachine<
    TContext,
    TEvent extends EventObject
  > = RegisteredMachinesMap<TContext, TEvent>[keyof RegisteredMachinesMap<
    TContext,
    TEvent
  >];

  export class StateNodeWithGeneratedTypes<
    TContext,
    TSchema,
    TEvent extends EventObject
  > extends StateNode<TContext, TSchema, TEvent> {}

  export type DelayedTransitions<
    TContext,
    TEvent extends EventObject,
    TSubState extends SubState
  > =
    | Record<
        string | number,
        | TSubState['targets']
        | SingleOrArray<TransitionConfig<TContext, TEvent, TSubState>>
      >
    | Array<
        TransitionConfig<TContext, TEvent, TSubState> & {
          delay: number | string | Expr<TContext, TEvent, number>;
        }
      >;

  export type InterpreterWithMatches<
    TContext,
    TSchema,
    TEvent extends EventObject,
    Id extends string
  > = Omit<Interpreter<TContext, TSchema, TEvent>, 'state'> & {
    state: StateWithMatches<
      TContext,
      TEvent,
      Extract<
        RegisteredMachine<TContext, TEvent>,
        {
          id: Id;
        }
      >['_matches']
    >;
  };

  export type StateWithMatches<
    TContext,
    TEvent extends EventObject,
    TMatches
  > = Omit<State<TContext, TEvent>, 'matches'> & {
    matches: (matches: TMatches) => boolean;
  };

  export function interpret<
    TContext,
    TSchema,
    TEvent extends EventObject,
    Id extends string
  >(
    machine: Extract<RegisteredMachine<TContext, TEvent>, { id: Id }>,
    options: Extract<
      RegisteredMachine<TContext, TEvent>,
      { id: Id }
    >['_options'],
  ): InterpreterWithMatches<TContext, TSchema, TEvent, Id>;

  export function Machine<
    TContext,
    TEvent extends EventObject,
    Id extends keyof RegisteredMachinesMap<TContext, TEvent>
  >(
    config: MachineConfig<
      TContext,
      TEvent,
      RegisteredMachinesMap<TContext, TEvent>[Id]['_subState']
    >,
  ): RegisteredMachinesMap<TContext, TEvent>[Id];

  export function createMachine<
    TContext,
    TEvent extends EventObject,
    Id extends keyof RegisteredMachinesMap<TContext, TEvent>
  >(
    config: MachineConfig<
      TContext,
      TEvent,
      RegisteredMachinesMap<TContext, TEvent>[Id]['_subState']
    >,
  ): RegisteredMachinesMap<TContext, TEvent>[Id];

  export interface MachineConfig<
    TContext,
    TEvent extends EventObject,
    TSubState extends SubState
  > extends StateNodeConfig<TContext, TEvent, TSubState> {
    /**
     * The initial context (extended state)
     */
    context?: TContext | (() => TContext);
    /**
     * The machine's own version.
     */
    version?: string;
  }

  export interface SubState {
    targets: string;
    sources: string;
    states: Record<string, SubState>;
  }

  export type TransitionConfigTarget<TSubState extends SubState> =
    | TSubState['targets']
    | undefined;

  export type TransitionTarget<TSubState extends SubState> = SingleOrArray<
    TSubState['targets']
  >;

  export interface TransitionConfig<
    TContext,
    TEvent extends EventObject,
    TSubState extends SubState
  > {
    cond?: Condition<TContext, TEvent>;
    actions?: Actions<TContext, TEvent>;
    in?: StateValue;
    internal?: boolean;
    target?: TransitionTarget<TSubState>;
    meta?: Record<string, any>;
  }

  export type TransitionConfigOrTarget<
    TContext,
    TEvent extends EventObject,
    TSubState extends SubState
  > = SingleOrArray<
    | TransitionConfigTarget<TSubState>
    | TransitionConfig<TContext, TEvent, TSubState>
  >;

  export type TransitionsConfigMap<
    TContext,
    TEvent extends EventObject,
    TSubState extends SubState
  > = {
    [K in TEvent['type']]?: TransitionConfigOrTarget<
      TContext,
      TEvent extends {
        type: K;
      }
        ? TEvent
        : never,
      TSubState
    >;
  } & {
    ''?: TransitionConfigOrTarget<TContext, TEvent, TSubState>;
  } & {
    '*'?: TransitionConfigOrTarget<TContext, TEvent, TSubState>;
  };

  export type TransitionsConfigArray<
    TContext,
    TEvent extends EventObject,
    TSubState extends SubState
  > = Array<TransitionsConfigMap<TContext, TEvent, TSubState>>;

  export type TransitionsConfig<
    TContext,
    TEvent extends EventObject,
    TSubState extends SubState
  > =
    | TransitionsConfigMap<TContext, TEvent, TSubState>
    | TransitionsConfigArray<TContext, TEvent, TSubState>;

  export interface StateNodeConfig<
    TContext,
    TEvent extends EventObject,
    TSubState extends SubState
  > {
    /**
     * The relative key of the state node, which represents its location in the overall state value.
     * This is automatically determined by the configuration shape via the key where it was defined.
     */
    key?: string;
    /**
     * The initial state node key.
     */
    initial?: keyof TSubState['states'];
    /**
     * @deprecated
     */
    parallel?: boolean | undefined;
    /**
     * The type of this state node:
     *
     *  - `'atomic'` - no child state nodes
     *  - `'compound'` - nested child state nodes (XOR)
     *  - `'parallel'` - orthogonal nested child state nodes (AND)
     *  - `'history'` - history state node
     *  - `'final'` - final state node
     */
    type?: 'atomic' | 'compound' | 'parallel' | 'final' | 'history';
    /**
     * The initial context (extended state) of the machine.
     *
     * Can be an object or a function that returns an object.
     */
    context?: TContext | (() => TContext);
    /**
     * Indicates whether the state node is a history state node, and what
     * type of history:
     * shallow, deep, true (shallow), false (none), undefined (none)
     */
    history?: 'shallow' | 'deep' | boolean | undefined;
    /**
     * The mapping of state node keys to their state node configurations (recursive).
     */
    states?: {
      [K in keyof TSubState['states']]: StateNodeConfig<
        TContext,
        TEvent,
        TSubState['states'][K]
      >;
    };
    /**
     * The services to invoke upon entering this state node. These services will be stopped upon exiting this state node.
     */
    invoke?: SingleOrArray<
      InvokeConfig<TContext, TEvent, TSubState> | StateMachine<any, any, any>
    >;
    /**
     * The mapping of event types to their potential transition(s).
     */
    on?: TransitionsConfig<TContext, TEvent, TSubState>;
    /**
     * The action(s) to be executed upon entering the state node.
     *
     * @deprecated Use `entry` instead.
     */
    onEntry?: Actions<
      TContext,
      Extract<TEvent, { type: TSubState['sources'] }>
    >;
    /**
     * The action(s) to be executed upon entering the state node.
     */
    entry?: Actions<TContext, Extract<TEvent, { type: TSubState['sources'] }>>;
    /**
     * The action(s) to be executed upon exiting the state node.
     *
     * @deprecated Use `exit` instead.
     */
    onExit?: Actions<TContext, TEvent>;
    /**
     * The action(s) to be executed upon exiting the state node.
     */
    exit?: Actions<TContext, TEvent>;
    /**
     * The potential transition(s) to be taken upon reaching a final child state node.
     *
     * This is equivalent to defining a `[done(id)]` transition on this state node's `on` property.
     */
    onDone?:
      | TSubState['targets']
      | SingleOrArray<TransitionConfig<TContext, DoneEventObject, TSubState>>;
    /**
     * The mapping (or array) of delays (in milliseconds) to their potential transition(s).
     * The delayed transitions are taken after the specified delay in an interpreter.
     */
    after?: DelayedTransitions<TContext, TEvent, TSubState>;
    /**
     * An eventless transition that is always taken when this state node is active.
     * Equivalent to a transition specified as an empty `''`' string in the `on` property.
     */
    always?: TransitionConfigOrTarget<
      TContext,
      Extract<TEvent, { type: TSubState['sources'] }>,
      TSubState
    >;
    /**
     * The activities to be started upon entering the state node,
     * and stopped upon exiting the state node.
     */
    activities?: SingleOrArray<
      Activity<TContext, Extract<TEvent, { type: TSubState['sources'] }>>
    >;
    /**
     * @private
     */
    parent?: StateNode<TContext, any, TEvent>;
    strict?: boolean | undefined;
    /**
     * The meta data associated with this state node, which will be returned in State instances.
     */
    meta?: any;
    /**
     * The data sent with the "done.state._id_" event if this is a final state node.
     *
     * The data will be evaluated with the current `context` and placed on the `.data` property
     * of the event.
     */
    data?:
      | Mapper<TContext, TEvent, any>
      | PropertyMapper<TContext, TEvent, any>;
    /**
     * The unique ID of the state node, which can be referenced as a transition target via the
     * `#id` syntax.
     */
    id?: string | undefined;
    /**
     * The string delimiter for serializing the path to a string. The default is "."
     */
    delimiter?: string;
    /**
     * The order this state node appears. Corresponds to the implicit SCXML document order.
     */
    order?: number;
  }
}
