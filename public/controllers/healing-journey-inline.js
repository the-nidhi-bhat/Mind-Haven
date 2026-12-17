
    // Critical: Redirect to assessment if not completed
    (function () {
      try {
        const raw = window.havenRecords.getItem("mh_stress_assessment");
        const currentUser = window.havenRecords.getItem('mh_user') || sessionStorage.getItem('mh_user');

        if (!raw) { throw "No data"; }

        const data = JSON.parse(raw);

        // STRICT CHECK: The data MUST have a userEmail and it MUST match the current user.
        if (!data.userEmail || data.userEmail !== currentUser) {
          throw "User mismatch";
        }

        if (typeof data.totalScore !== "number") {
          throw "Invalid score";
        }

        // If we get here, data is valid. Show the UI ASAP.
        window.addEventListener('haven-ready', () => {
          document.body.style.visibility = 'visible';
          document.body.style.opacity = '1';
        });

      } catch (e) {
        console.warn("Redirecting because:", e);
        // Clear the invalid data to keep things clean
        window.havenRecords.removeItem("mh_stress_assessment");
        window.location.replace("/assessment");
      }
    })();
  