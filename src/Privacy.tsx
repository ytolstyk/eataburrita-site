import { BoringContainer } from "./styles";

export function Privacy() {
  return (
    <BoringContainer>
      <strong>Eat-a-Burrita Privacy Policy</strong>
      <p>
        This privacy policy applies to the Eat-a-Burrita app (hereby referred to
        as "Application") for mobile devices that was created by Yuriy Tolstykh
        (hereby referred to as "Service Provider") as a Free service. This
        service is intended for use "AS IS".
      </p>
      <br />
      <strong>Information Collection and Use</strong>
      <p>
        The Application stores the following information on your device to
        provide its features:
      </p>
      <ul>
        <li>
          <strong>Burrito log entries</strong> — the time of each entry and, if
          you add them, a location name, GPS coordinates, a calorie estimate and
          a photo
        </li>
        <li>
          <strong>Restaurant notes and menu scans</strong> — your ratings, notes
          and map visibility choices for restaurants, and the restaurant name
          and menu items from menus you scan and save
        </li>
        <li>
          <strong>App preferences and history</strong> — settings such as dark
          mode and notification toggles, ingredient checkboxes, unlocked
          achievements, and which spot a nearby alert was last sent for and when
        </li>
      </ul>
      <p>
        The Service Provider does not operate a server that receives your burrito
        log, notes, photos or location. Some information does leave your device,
        as described below.
      </p>
      <p>
        <strong>Android backup and device transfer.</strong> If backup is turned
        on in your device settings, Android may copy the Application's data,
        which can include your burrito log, locations, photos and preferences,
        to your Google account or to a new device. The Service Provider cannot
        access those copies. You can manage them in your device and Google
        account settings.
      </p>
      <br />
      <strong>Location Data</strong>
      <p>
        <strong>
          Eat-a-Burrita collects location data to enable nearby spot alerts, even
          when the app is closed or not in use.
        </strong>{" "}
        Nearby spot alerts are optional and off unless you turn them on.
      </p>
      <p>The Application requests the following location permissions:</p>
      <ul>
        <li>
          <strong>
            Precise and approximate location (ACCESS_FINE_LOCATION and
            ACCESS_COARSE_LOCATION)
          </strong>{" "}
          — used to find restaurants near you on the map and when you log a
          burrito, to tag an entry with a location if you choose one, and to
          determine your country for the local recipe recommendation. The home
          and map screens receive location updates only while they are on screen.
        </li>
        <li>
          <strong>Background location (ACCESS_BACKGROUND_LOCATION)</strong> —
          used for nearby spot alerts: detecting when you come within 300 meters
          of one of your three most visited burrito spots, and sending you a
          notification. The coordinates of those spots are registered with Google
          Play services, which performs the detection on the Application's
          behalf. The Application does not upload your background location to the
          Service Provider. Before asking for this permission, the Application
          explains how it is used, and the feature works only if you choose
          "Allow all the time". You can turn alerts off in the App's Settings or
          revoke the permission in your device's system settings at any time.
        </li>
      </ul>
      <p>
        Location is sent to Google in the following cases: to display the map and
        search for nearby restaurants (Google Maps and Google Places), and to
        look up your country when you open recipes (your device's geocoding
        service). Text you type into a restaurant search field is sent to Google
        Places. The Service Provider does not receive this information.
      </p>
      <br />
      <strong>Camera and Photos</strong>
      <p>
        The Application requests camera access (CAMERA permission), and lets you
        pick existing images, for the following features:
      </p>
      <ul>
        <li>
          <strong>Burrito scanner</strong> — a reduced-size copy of your photo is
          sent to the Google Gemini API to judge whether it shows a burrito.
        </li>
        <li>
          <strong>Menu scanner</strong> — reduced-size copies of your menu photos
          are sent to the Google Gemini API to find the burritos listed on them.
          The results can be saved on your device.
        </li>
        <li>
          <strong>Photos on log entries</strong> — copies of photos you attach to
          your log are stored on your device. The Service Provider does not
          receive them. They may be included in Android backups, as described
          above.
        </li>
      </ul>
      <p>
        Images sent to the Gemini API are handled by Google under the{" "}
        <a
          href="https://ai.google.dev/gemini-api/terms"
          target="_blank"
          rel="noopener noreferrer"
        >
          Gemini API Additional Terms of Service
        </a>{" "}
        and Google's Privacy Policy. Avoid scanning images that contain people or
        sensitive information.
      </p>
      <br />
      <strong>Sharing and Support</strong>
      <p>
        When you use a share button, the text or image you share goes to the app
        you select. If you send a bug report, your email app opens a message that
        includes the app version, and the Service Provider receives your email
        address and whatever you choose to send.
      </p>
      <br />
      <strong>Notifications</strong>
      <p>
        The Application requests notification permission (POST_NOTIFICATIONS) to
        send the following local notifications, all of which are optional and
        individually toggleable in Settings:
      </p>
      <ul>
        <li>
          <strong>Reminders</strong> — sent after 3 or 7 days without logging a
          burrito to encourage you to keep your streak going.
        </li>
        <li>
          <strong>Streak milestones</strong> — sent when you reach a consecutive
          day streak (7, 14, 30, or 50 days).
        </li>
        <li>
          <strong>Nearby spot alerts</strong> — sent when you come near one of
          your top burrito spots (requires background location permission).
        </li>
        <li>
          <strong>Weekly recap</strong> — a Monday summary of your
          burrito activity from the prior week.
        </li>
      </ul>
      <p>
        Reminders, nearby spot alerts and the weekly recap are only sent around
        breakfast (7–10 am), lunch (11:30 am–2 pm) and dinner (5–8 pm) in your
        device's local time. A nearby spot alert that would fall outside those
        times is not sent.
      </p>
      <p>
        All notifications are generated and delivered locally by the
        Application. No notification content or delivery data is transmitted to
        the Service Provider.
      </p>
      <br />
      <strong>Background Processing</strong>
      <p>
        The Application uses Android WorkManager to check periodically whether a
        reminder, streak milestone or weekly recap should be sent. If nearby spot
        alerts are on, it also refreshes the monitored spots when you open the
        app, when your top spots change, and after your device restarts
        (RECEIVE_BOOT_COMPLETED) or the app is updated. Home screen widgets you
        add display statistics from your log.
      </p>
      <br />
      <strong>Third Party Access</strong>
      <p>
        The Application uses the following third-party services. Google's
        software included in the Application may also collect technical
        information, such as device and diagnostic data, as described in{" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google's Privacy Policy
        </a>
        .
      </p>
      <ul>
        <li>
          <strong>Google Maps SDK &amp; Places API</strong> — receive your
          location and restaurant search text to display the map and find
          restaurants.
        </li>
        <li>
          <strong>Google Gemini API</strong> — receives reduced-size copies of
          images you submit to the burrito scanner or menu scanner.
        </li>
        <li>
          <strong>Google Play services</strong> — provide device location and
          detect when you are near a monitored spot.
        </li>
        <li>
          <strong>Android geocoding and backup services</strong> — convert your
          location to a country for recipes, and back up app data if you have
          backup turned on.
        </li>
      </ul>
      <p>
        The Service Provider may disclose information only as required by law,
        to protect rights or safety, or with trusted service providers who are
        bound by confidentiality obligations.
      </p>
      <br />
      <strong>Opt-Out Rights</strong>
      <p>
        You can disable individual features at any time:
      </p>
      <ul>
        <li>
          Turn off individual notification types in the App's Settings screen.
        </li>
        <li>
          Revoke location or camera permissions in your device's system settings
          at any time.
        </li>
        <li>
          You can stop all further collection of information by uninstalling the
          Application using the standard uninstall process available on your
          device or via the app marketplace.
        </li>
      </ul>
      <br />
      <strong>Data Retention and Deletion</strong>
      <p>
        Your data stays on your device until you delete it. You can delete
        individual burrito entries, or use "Reset All Stats" in Settings to
        delete all entries. You can delete log photos from the Memories screen
        and restaurant notes individually. Deleting or resetting entries does not
        remove saved restaurant notes, saved menu scans or stored copies of
        photos. To remove all of the Application's data from your device, clear
        the app's storage in your device settings or uninstall the Application.
        Backup copies held in your Google account are managed through your Google
        account and device settings. If you have questions about data deletion,
        contact the Service Provider at eataburrita@gmail.com.
      </p>
      <br />
      <strong>Children</strong>
      <p>
        The Service Provider does not use the Application to knowingly solicit
        data from or market to children under the age of 13. The Service
        Provider does not knowingly collect personally identifiable information
        from children. Parents and guardians are encouraged to monitor their
        children's use of the Application. If you believe a child has provided
        personally identifiable information through the Application, please
        contact the Service Provider at eataburrita@gmail.com. You must be at
        least 16 years of age to consent to the processing of your personally
        identifiable information (in some countries a parent or guardian may
        consent on your behalf).
      </p>
      <br />
      <strong>Security</strong>
      <p>
        The Service Provider is concerned about safeguarding the confidentiality
        of your information. Since your data is kept on your device, and in any
        backups you enable, its security depends in part on the security of your
        device and Google account. The Service Provider recommends using device-level security
        features such as screen locks and keeping your operating system updated.
      </p>
      <br />
      <strong>Changes</strong>
      <p>
        This Privacy Policy may be updated from time to time for any reason. The
        Service Provider will notify you of any changes to the Privacy Policy by
        updating this page with the new Privacy Policy. You are advised to
        consult this Privacy Policy regularly for any changes, as continued use
        is deemed approval of all changes.
      </p>
      <br />
      <p>This privacy policy is effective as of 2026-12-07</p>
      <br />
      <strong>Your Consent</strong>
      <p>
        By using the Application, you are consenting to the processing of your
        information as set forth in this Privacy Policy now and as amended by
        us.
      </p>
      <br />
      <strong>Contact Us</strong>
      <p>
        If you have any questions regarding privacy while using the Application,
        or have questions about the practices, please contact the Service
        Provider via email at eataburrita@gmail.com.
      </p>
    </BoringContainer>
  );
}
