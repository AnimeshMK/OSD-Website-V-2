"""Google Sheets integration service.

Appends form-submission rows to a shared Google Spreadsheet via a Google Apps Script Web App.
Falls back silently (with logging) when the webhook URL is missing.
"""

import logging
import requests

logger = logging.getLogger(__name__)

class GoogleSheetsService:
    """Service to post form data to a Google Apps Script Web App."""

    def __init__(self, script_url: str):
        self._script_url = script_url

        if not self._script_url:
            logger.warning(
                "GOOGLE_APPS_SCRIPT_URL is not set in environment or config. "
                "Sheets sync is DISABLED – data will only be saved to the local DB."
            )

    @property
    def is_available(self) -> bool:
        return bool(self._script_url)

    def send_to_script(self, payload: dict):
        """Send JSON payload to the Google Apps Script Web App."""
        if not self.is_available:
            logger.debug("Sheets script URL unavailable – skipping append.")
            return

        try:
            # Apps Script returns a 302 redirect on successful POST.
            # If we allow redirects, requests tries to fetch the redirect URL, which often fails with
            # a 411 Length Required or drops the payload. So we disable redirects and accept 302 as success.
            response = requests.post(self._script_url, json=payload, timeout=15, allow_redirects=False)
            
            # Treat 302 (Found) as success for Apps Script web hooks
            if response.status_code not in (200, 201, 302):
                response.raise_for_status()
            
            logger.info("Successfully sent payload to Google Apps Script.")

        except requests.exceptions.HTTPError as e:
            logger.error("HTTP error when sending to Apps Script: %s - Response: %s", e, e.response.text)
        except requests.exceptions.RequestException as e:
            logger.exception("Failed to send data to Google Apps Script Web App: %s", e)


# ── Module-level singleton (initialised lazily by the app) ───────────

_service_instance: GoogleSheetsService | None = None


def init_sheets_service(app):
    """Call once from the app factory to create the singleton."""
    global _service_instance
    _service_instance = GoogleSheetsService(
        script_url=app.config.get("GOOGLE_APPS_SCRIPT_URL", ""),
    )


def get_sheets_service() -> GoogleSheetsService:
    """Return the initialised service or a dummy that does nothing."""
    if _service_instance is None:
        return GoogleSheetsService("")
    return _service_instance
