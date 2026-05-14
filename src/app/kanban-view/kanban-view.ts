import { html, css, LitElement, unsafeCSS } from 'lit';
import { customElement, state, query } from 'lit/decorators.js';
import { defineComponents, IgcAvatarComponent, IgcButtonComponent, IgcCardComponent, IgcDialogComponent, IgcIconButtonComponent, IgcIconComponent, IgcInputComponent, IgcSelectComponent } from 'igniteui-webcomponents';
import { ifDefined } from 'lit/directives/if-defined.js';
import baseStyles from '/src/app/base-view-styles.css?inline';

defineComponents(IgcIconComponent, IgcAvatarComponent, IgcCardComponent, IgcIconButtonComponent, IgcButtonComponent, IgcDialogComponent, IgcInputComponent, IgcSelectComponent);

@customElement('app-kanban-view')
export default class KanbanView extends LitElement {
  static styles = css`
    :host {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      overflow: auto;
    }
    .row-layout {
      display: flex;
    }
    .group {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-grow: 1;
      flex-shrink: 0;
    }
    .column-layout {
      display: flex;
      flex-direction: column;
    }
    .group_1 {
      background-color: rgba(96, 96, 96, 0.05);
      border-color: rgba(96, 96, 96, 0.15);
      border-width: 0px 3px 0px 0px;
      border-style: solid;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      position: relative;
      padding: 0 0 32px;
      min-width: 280px;
      min-height: 50px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .group_2 {
      background-color: #A249A5;
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      margin: 0 0 16px;
      padding: 16px 24px;
      min-width: 280px;
      min-height: 80px;
    }
    .group_3 {
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .card {
      margin: 0 16px 16px;
      height: max-content;
      flex-shrink: 0;
    }
    .group_4 {
      background-color: #19AD87;
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      margin: 0 0 16px;
      padding: 16px 24px;
      min-width: 280px;
      min-height: 80px;
    }
    .group_5 {
      background-color: rgba(96, 96, 96, 0.05);
      border-color: rgba(96, 96, 96, 0.15);
      border-width: 0px 3px 0px 0px;
      border-style: solid;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      position: relative;
      min-width: 280px;
      min-height: 50px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .group_6 {
      background-color: #FE7659;
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      margin: 0 0 16px;
      padding: 16px 24px;
      min-width: 280px;
      min-height: 80px;
    }
    .group_7 {
      background-color: #99B34D;
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      margin: 0 0 16px;
      padding: 16px 24px;
      min-width: 280px;
      min-height: 80px;
    }
    .group_8 {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      position: relative;
      width: 480px;
      min-width: 50px;
      min-height: 50px;
      max-width: 480px;
    }
    .group_9 {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      position: relative;
      min-width: 50px;
      min-height: 50px;
    }
    .icon {
      --size: 24px;
      font-size: 24px;
      width: 24px;
      height: 24px;
      color: var(--ig-surface-500);
      margin: 0 8px 0 0;
    }
    .h6 {
      color: var(--ig-surface-500);
      height: max-content;
      min-width: min-content;
    }
    .avatar::part(base) {
      color: var(--ig-surface-500);
      background-color: rgba(0, 0, 0, 0.1);
    }
    .image {
      height: 100%;
      min-height: 100%;
      max-height: 100%;
    }
    .icon_1 {
      color: rgba(256, 256, 256, 0.7);
    }
    .text {
      height: max-content;
      min-width: min-content;
    }
    .icon_2 {
      --size: 24px;
      font-size: 24px;
      width: 24px;
      height: 24px;
    }
    .icon_3 {
      color: var(--ig-surface-500);
    }
    .avatar_1::part(base) {
      background-color: transparent;
    }
    .avatar_2::part(base) {
      background-color: transparent;
    }
    .avatar_3::part(base) {
      background-color: transparent;
    }
    .avatar_4::part(base) {
      color: var(--ig-surface-500);
      background-color: rgba(0, 0, 0, 0.1);
    }
    .avatar_5::part(base) {
      background-color: transparent;
    }
    .avatar_6::part(base) {
      background-color: transparent;
    }
    .avatar_7::part(base) {
      background-color: transparent;
    }
    .avatar_8::part(base) {
      background-color: transparent;
    }
    .avatar_9::part(base) {
      background-color: transparent;
    }
    .avatar_10::part(base) {
      color: var(--ig-surface-500);
      background-color: rgba(0, 0, 0, 0.1);
    }
    .avatar_11::part(base) {
      background-color: transparent;
    }
    .avatar_12::part(base) {
      background-color: transparent;
    }
    .avatar_13::part(base) {
      background-color: transparent;
    }
    .avatar_14::part(base) {
      background-color: transparent;
    }
    .avatar_15::part(base) {
      color: var(--ig-surface-500);
      background-color: rgba(0, 0, 0, 0.1);
    }
    .avatar_16::part(base) {
      background-color: transparent;
    }
    .avatar_17::part(base) {
      background-color: transparent;
    }
    .avatar_18::part(base) {
      background-color: transparent;
    }
    .avatar_19::part(base) {
      background-color: transparent;
    }
    .avatar_20::part(base) {
      background-color: transparent;
    }
    .media-content {
      height: 150px;
    }
    .icon-button::part(base) {
      color: rgba(256, 256, 256, 0.7);
      background-color: rgba(256, 256, 256, 0.07);
    }
    .button {
      --ig-size: var(--ig-size-medium);
      height: max-content;
    }
    .input {
      margin: 0 0 16px;
      height: max-content;
      min-width: min-content;
    }
    .select {
      margin: 0 16px 0 0;
      height: max-content;
      min-width: min-content;
      flex-grow: 1;
      flex-basis: 0;
    }
    .select_1 {
      height: max-content;
      min-width: min-content;
      flex-grow: 1;
      flex-basis: 0;
    }
    .button_1 {
      --ig-size: var(--ig-size-medium);
      margin: 0 16px 16px 0;
      height: max-content;
    }
    .button_2 {
      right: 24px;
      bottom: 24.000017284292035px;
      position: absolute;
      width: max-content;
      height: max-content;
    }
    .button_2_1::part(base) {
      color: var(--ig-surface-500);
      background-color: var(--ig-secondary-500);
    }
    .new-task-dialog {
      position: absolute;
    }
  `;

  @state()
  private value?: string;

  @query('#new-task-dialog')
  private newTaskDialog?: IgcDialogComponent;

  render() {
    return html`
      <link href='https://fonts.googleapis.com/icon?family=Material+Icons' rel='stylesheet'>
      <style>${unsafeCSS(baseStyles)}</style>
      <div class="row-layout group">
        <div class="column-layout group_1">
          <div class="row-layout group_2">
            <div class="row-layout group_3">
              <span class="material-icons icon">
                assignment
              </span>
              <h6 class="h6">
                To do
              </h6>
            </div>
            <igc-avatar initials="3" shape="circle" class="avatar"></igc-avatar>
          </div>
          <igc-card class="card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar src="/src/assets/Avatar2.png" shape="circle" class="avatar_1"></igc-avatar>
              </div>
              <h3 slot="title">
                Create brand guidelines
              </h3>
              <h5 slot="subtitle">
                Deadline: Nov 19, 2021
              </h5>
            </igc-card-header>
            <igc-card-media class="media-content">
              <img src="/src/assets/BrandGuidelines.png" alt="" class="image" />
            </igc-card-media>
            <igc-card-actions>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  attach_file
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  archive
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  share
                </span>
              </igc-icon-button>
              <igc-button variant="flat" type="button" slot="end" class="button">
                COMPLETE
              </igc-button>
            </igc-card-actions>
          </igc-card>
          <igc-card class="card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar src="/src/assets/Avatar6.png" shape="circle" class="avatar_2"></igc-avatar>
              </div>
              <h3 slot="title">
                App Preview
              </h3>
              <h5 slot="subtitle">
                Deadline: Nov 24, 2021
              </h5>
            </igc-card-header>
            <igc-card-media class="media-content">
              <img src="/src/assets/AppPreview.png" alt="" class="image" />
            </igc-card-media>
            <igc-card-actions>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  attach_file
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  archive
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  share
                </span>
              </igc-icon-button>
              <igc-button variant="flat" type="button" slot="end" class="button">
                COMPLETE
              </igc-button>
            </igc-card-actions>
          </igc-card>
          <igc-card class="card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar src="/src/assets/Avatar9.png" shape="circle" class="avatar_3"></igc-avatar>
              </div>
              <h3 slot="title">
                Cloud Integration
              </h3>
              <h5 slot="subtitle">
                Deadline: Nov 28, 2021
              </h5>
            </igc-card-header>
            <igc-card-actions>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  attach_file
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  archive
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  share
                </span>
              </igc-icon-button>
              <igc-button variant="flat" type="button" slot="end" class="button">
                COMPLETE
              </igc-button>
            </igc-card-actions>
          </igc-card>
        </div>
        <div class="column-layout group_1">
          <div class="row-layout group_4">
            <div class="row-layout group_3">
              <span class="material-icons icon">
                developer_board
              </span>
              <h6 class="h6">
                In Development
              </h6>
            </div>
            <igc-avatar initials="5" shape="circle" class="avatar_4"></igc-avatar>
          </div>
          <igc-card class="card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar src="/src/assets/Avatar6.png" shape="circle" class="avatar_5"></igc-avatar>
              </div>
              <h3 slot="title">
                Connect to DataSources
              </h3>
              <h5 slot="subtitle">
                Deadline: Oct 28, 2021
              </h5>
            </igc-card-header>
            <igc-card-actions>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  attach_file
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  archive
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  share
                </span>
              </igc-icon-button>
              <igc-button variant="flat" type="button" slot="end" class="button">
                COMPLETE
              </igc-button>
            </igc-card-actions>
          </igc-card>
          <igc-card class="card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar src="/src/assets/Avatar3.png" shape="circle" class="avatar_6"></igc-avatar>
              </div>
              <h3 slot="title">
                Build App
              </h3>
              <h5 slot="subtitle">
                Deadline: Oct 28, 2021
              </h5>
            </igc-card-header>
            <igc-card-media class="media-content">
              <img src="/src/assets/BuildApp.png" alt="" class="image" />
            </igc-card-media>
            <igc-card-content>
              <p class="typography__body-1 text">
                Body 1
              </p>
            </igc-card-content>
            <igc-card-actions>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  attach_file
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  archive
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  share
                </span>
              </igc-icon-button>
              <igc-button variant="flat" type="button" slot="end" class="button">
                COMPLETE
              </igc-button>
            </igc-card-actions>
          </igc-card>
          <igc-card class="card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar src="/src/assets/Avatar5.png" shape="circle" class="avatar_7"></igc-avatar>
              </div>
              <h3 slot="title">
                Copy-Paste Update
              </h3>
              <h5 slot="subtitle">
                Deadline: Oct 24, 2021
              </h5>
            </igc-card-header>
            <igc-card-actions>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  attach_file
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  archive
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  share
                </span>
              </igc-icon-button>
              <igc-button variant="flat" type="button" slot="end" class="button">
                COMPLETE
              </igc-button>
            </igc-card-actions>
          </igc-card>
          <igc-card class="card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar src="/src/assets/Avatar2.png" shape="circle" class="avatar_8"></igc-avatar>
              </div>
              <h3 slot="title">
                Grid Data-Binding
              </h3>
              <h5 slot="subtitle">
                Deadline: Oct 26, 2021
              </h5>
            </igc-card-header>
            <igc-card-actions>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  attach_file
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  archive
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  share
                </span>
              </igc-icon-button>
              <igc-button variant="flat" type="button" slot="end" class="button">
                COMPLETE
              </igc-button>
            </igc-card-actions>
          </igc-card>
          <igc-card class="card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar src="https://d3cg6cexo8t5ug.cloudfront.net/avatars/avatar10.png" shape="circle" class="avatar_9"></igc-avatar>
              </div>
              <h3 slot="title">
                Main Dashboard Design
              </h3>
              <h5 slot="subtitle">
                Deadline: Oct 20, 2021
              </h5>
            </igc-card-header>
            <igc-card-actions>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  attach_file
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  archive
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  share
                </span>
              </igc-icon-button>
              <igc-button variant="flat" type="button" slot="end" class="button">
                COMPLETE
              </igc-button>
            </igc-card-actions>
          </igc-card>
        </div>
        <div class="column-layout group_5">
          <div class="row-layout group_6">
            <div class="row-layout group_3">
              <span class="material-icons icon">
                assignment_late
              </span>
              <h6 class="h6">
                Validation
              </h6>
            </div>
            <igc-avatar initials="4" shape="circle" class="avatar_10"></igc-avatar>
          </div>
          <igc-card class="card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar src="/src/assets/Avatar7.png" shape="circle" class="avatar_11"></igc-avatar>
              </div>
              <h3 slot="title">
                Update Samples
              </h3>
              <h5 slot="subtitle">
                Deadline: Oct 15, 2021
              </h5>
            </igc-card-header>
            <igc-card-media class="media-content">
              <img src="/src/assets/Samples.png" alt="" class="image" />
            </igc-card-media>
            <igc-card-actions>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  attach_file
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  archive
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  share
                </span>
              </igc-icon-button>
              <igc-button variant="flat" type="button" slot="end" class="button">
                COMPLETE
              </igc-button>
            </igc-card-actions>
          </igc-card>
          <igc-card class="card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar src="/src/assets/Avatar6.png" shape="circle" class="avatar_12"></igc-avatar>
              </div>
              <h3 slot="title">
                Floating Toolbar
              </h3>
              <h5 slot="subtitle">
                Deadline: Oct 14, 2021
              </h5>
            </igc-card-header>
            <igc-card-actions>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  attach_file
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  archive
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  share
                </span>
              </igc-icon-button>
              <igc-button variant="flat" type="button" slot="end" class="button">
                COMPLETE
              </igc-button>
            </igc-card-actions>
          </igc-card>
          <igc-card class="card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar src="/src/assets/Avatar9.png" shape="circle" class="avatar_13"></igc-avatar>
              </div>
              <h3 slot="title">
                Input Update
              </h3>
              <h5 slot="subtitle">
                Deadline: Oct 17, 2021
              </h5>
            </igc-card-header>
            <igc-card-media class="media-content">
              <img src="/src/assets/Inputs.png" alt="" class="image" />
            </igc-card-media>
            <igc-card-actions>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  attach_file
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  archive
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  share
                </span>
              </igc-icon-button>
              <igc-button variant="flat" type="button" slot="end" class="button">
                COMPLETE
              </igc-button>
            </igc-card-actions>
          </igc-card>
          <igc-card class="card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar src="/src/assets/Avatar3.png" shape="circle" class="avatar_14"></igc-avatar>
              </div>
              <h3 slot="title">
                App Library
              </h3>
              <h5 slot="subtitle">
                Deadline: Oct 16, 2021
              </h5>
            </igc-card-header>
            <igc-card-media class="media-content">
              <img src="/src/assets/AppLIbrary.png" alt="" class="image" />
            </igc-card-media>
            <igc-card-actions>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  attach_file
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  archive
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  share
                </span>
              </igc-icon-button>
              <igc-button variant="flat" type="button" slot="end" class="button">
                COMPLETE
              </igc-button>
            </igc-card-actions>
          </igc-card>
        </div>
        <div class="column-layout group_1">
          <div class="row-layout group_7">
            <div class="row-layout group_3">
              <span class="material-icons icon">
                check_circle
              </span>
              <h6 class="h6">
                Done
              </h6>
            </div>
            <igc-avatar initials="5" shape="circle" class="avatar_15"></igc-avatar>
          </div>
          <igc-card class="card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar src="/src/assets/Avatar8.png" shape="circle" class="avatar_16"></igc-avatar>
              </div>
              <h3 slot="title">
                Onboarding Experience
              </h3>
              <h5 slot="subtitle">
                October 13, 2021
              </h5>
            </igc-card-header>
            <igc-card-actions>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  attach_file
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  archive
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  share
                </span>
              </igc-icon-button>
              <igc-button variant="flat" type="button" slot="end" class="button">
                ARCHIVE
              </igc-button>
            </igc-card-actions>
          </igc-card>
          <igc-card class="card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar src="/src/assets/Avatar2.png" shape="circle" class="avatar_17"></igc-avatar>
              </div>
              <h3 slot="title">
                Design Specs
              </h3>
              <h5 slot="subtitle">
                October 9, 2021
              </h5>
            </igc-card-header>
            <igc-card-actions>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  attach_file
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  archive
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  share
                </span>
              </igc-icon-button>
              <igc-button variant="flat" type="button" slot="end" class="button">
                ARCHIVE
              </igc-button>
            </igc-card-actions>
          </igc-card>
          <igc-card class="card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar src="/src/assets/Avatar10.png" shape="circle" class="avatar_18"></igc-avatar>
              </div>
              <h3 slot="title">
                File Parser
              </h3>
              <h5 slot="subtitle">
                October 10, 2021
              </h5>
            </igc-card-header>
            <igc-card-media class="media-content">
              <img src="/src/assets/SketchParser.png" alt="" class="image" />
            </igc-card-media>
            <igc-card-actions>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  attach_file
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  archive
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  share
                </span>
              </igc-icon-button>
              <igc-button variant="flat" type="button" slot="end" class="button">
                ARCHIVE
              </igc-button>
            </igc-card-actions>
          </igc-card>
          <igc-card class="card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar src="/src/assets/Avatar2.png" shape="circle" class="avatar_19"></igc-avatar>
              </div>
              <h3 slot="title">
                Final Mockups
              </h3>
              <h5 slot="subtitle">
                October 13, 2021
              </h5>
            </igc-card-header>
            <igc-card-actions>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  attach_file
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  archive
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  share
                </span>
              </igc-icon-button>
              <igc-button variant="flat" type="button" slot="end" class="button">
                ARCHIVE
              </igc-button>
            </igc-card-actions>
          </igc-card>
          <igc-card class="card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar src="/src/assets/Avatar5.png" shape="circle" class="avatar_20"></igc-avatar>
              </div>
              <h3 slot="title">
                GitHub Integration
              </h3>
              <h5 slot="subtitle">
                September 30, 2021
              </h5>
            </igc-card-header>
            <igc-card-media class="media-content">
              <img src="/src/assets/Samples.png" alt="" class="image" />
            </igc-card-media>
            <igc-card-actions>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  attach_file
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  archive
                </span>
              </igc-icon-button>
              <igc-icon-button variant="flat" slot="start" class="icon-button">
                <span class="material-icons icon_1">
                  share
                </span>
              </igc-icon-button>
              <igc-button variant="flat" type="button" slot="end" class="button">
                ARCHIVE
              </igc-button>
            </igc-card-actions>
          </igc-card>
        </div>
      </div>
      <igc-dialog ?close-on-outside-click=${true} id="new-task-dialog" class="new-task-dialog">
        <p slot="title">Add New Task</p>
        <div class="column-layout group_8">
          <igc-input value=${ifDefined(this.value)} label="Task Title" ?outlined=${false} @igcChange=${(e: CustomEvent<string>) => this.value = e.detail} class="input"></igc-input>
          <div class="row-layout group_9">
            <igc-select ?outlined=${false} label="Project" placeholder="Pick a project" class="select">
              <span slot="prefix">
                <span class="material-icons icon_2">
                  assignment
                </span>
              </span>
              <igc-select-item value="Option">
                Fintech Project
              </igc-select-item>
              <igc-select-item value="Option">
                DataViz Project
              </igc-select-item>
              <igc-select-item value="Option">
                Onboarding Project
              </igc-select-item>
              <igc-select-item value="Option">
                AppBuilder Project
              </igc-select-item>
            </igc-select>
            <igc-select ?outlined=${false} label="Status" placeholder="Set Status" class="select_1">
              <span slot="prefix">
                <span class="material-icons icon_2">
                  schedule
                </span>
              </span>
              <igc-select-item value="Option">
                To Do
              </igc-select-item>
              <igc-select-item value="Option">
                In Development
              </igc-select-item>
              <igc-select-item value="Option">
                Validation
              </igc-select-item>
              <igc-select-item value="Option">
                Done
              </igc-select-item>
            </igc-select>
          </div>
        </div>
        <igc-button type="button" slot="footer" @click=${() => this.newTaskDialog?.toggle()} class="button_1">
          Create Task
        </igc-button>
      </igc-dialog>
      <igc-button variant="fab" @click=${() => this.newTaskDialog?.toggle()} class="button_2 button_2_1">
        <span class="material-icons icon_3">
          add
        </span>
      </igc-button>
    `;
  }
}
