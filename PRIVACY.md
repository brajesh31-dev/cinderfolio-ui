# Privacy and local state

The default Cinderfolio controls calculate and draw in the browser. They don't implement telemetry, user accounts or storage. The examples do not send input anywhere. The cel notes example displays only demonstration values in its own DOM; a reload clears them.

Embedders can observe composed `cinder-change` events on the host page and choose to store or transmit those values. Treat that as a separate application decision and disclose your own behavior. Keep sensitive values away from query strings or unnecessary logs. The published gallery uses GitHub's hosting and that service's policies; GitHub README status images can be delivered by a badge service. Self-host offline if external requests must be avoided. See [Support](SUPPORT.md) and [Security](SECURITY.md).
