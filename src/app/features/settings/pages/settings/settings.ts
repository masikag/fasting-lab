import { Component } from '@angular/core';
import { GeneralSettings } from '../general-settings/general-settings';
import { ProfileSettings } from '../profile-settings/profile-settings';
import { AccountSettings } from '../account-settings/account-settings';

@Component({
  selector: 'app-settings',
  imports: [GeneralSettings, ProfileSettings, AccountSettings],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings {}
