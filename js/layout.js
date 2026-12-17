
(function () {

    // ==========================================
    // 1. INITIAL SETTINGS
    // ==========================================

    var SS = window.PickupStore.get();

    var SIGNED = !!(
        SS.customer &&
        (SS.customer.phone || SS.customer.name)
    );

    var C = window.PICKUP_CONFIG || {};
    var S = window.PickupStore;

    var $ = function (s) {
        return Array.prototype.slice.call(
            document.querySelectorAll(s)
        );
    };


    // ==========================================
    // 2. DAYS AND DATE FUNCTIONS
    // ==========================================

    var D = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday'
    ];


    // Get the next occurrence of a pickup day
    function next(day) {

        var d = new Date();

        d.setHours(12, 0, 0, 0);

        do {
            d.setDate(d.getDate() + 1);
        } while (D[d.getDay()] !== day);

        return d;

    }


    // Format pickup date
    function fmt(d, long) {

        return (long ? D[d.getDay()] + ', ' : '') +
            d.getDate() + ' ' +
            d.toLocaleString('en-GB', {
                month: 'long'
            });

    }


    // ==========================================
    // 3. PICKUP ROUTE INFORMATION
    // ==========================================

    var R = {

        aba: [
            'Aba Road',
            'Tuesday',
            '7:00 AM',
            '9:00 AM'
        ],

        peter: [
            'Peter Odili Road',
            'Thursday',
            '5:00 AM',
            '12:00 PM'
        ],

        woji: [
            'Woji Road',
            'Saturday',
            '7:00 AM',
            '9:00 AM'
        ]

    };


    // Make route information available to other scripts
    window.PickupUI = {
        R: R,
        next: next,
        fmt: fmt
    };


    // ==========================================
    // 4. NAVIGATION LINKS
    // ==========================================

    var page = location.pathname.split('/').pop() || 'index.html';


    // Creates navigation links
    function nav(items) {

        return items.map(function (i) {

            return '<a href="' + i[0] + '"' +
                (i[2] ? ' class="sh-cta"' : '') +
                (page === i[0] ? ' aria-current="page"' : '') +
                '>' + i[1] + '</a>';

        }).join('');

    }


    // CUSTOMER NAVIGATION LINKS
    var CUST = [

        ['index.html', 'Home'],
        ['dashboard.html', 'Dashboard'],
        ['locations.html', 'Locations'],
        ['reminders.html', 'Reminders'],
        ['report.html', 'Report a missed pickup'],
        ['extra-booking.html', 'Book extra pickup', 1]

    ];


    // STAFF NAVIGATION LINKS
    var STAFF = [

        ['ops.html', 'Operations'],
        ['index.html', 'Customer site →']

    ];


    // ==========================================
    // 5. DISPLAY WEBSITE HEADER
    // ==========================================

    $('[data-site-header]').forEach(function (el) {

        var st = el.dataset.variant === 'staff';
        var auth = el.dataset.variant === 'auth';

        var h = document.createElement('div');


        h.innerHTML =

            '<header class="site-header">' +

                '<div class="sh-in">' +


                    // HEADER LOGO
                    '<a class="sh-logo" href="' +
                    (st ? 'ops.html' : 'locations.html') +
                    '" aria-label="PICKUP home">' +

                        '<img src="assets/logo.svg" alt="PICKUP" height="34">' +

                    '</a>' +


                    // MOBILE MENU BUTTON
                    (auth
                        ? ''
                        : '<button class="sh-toggle" type="button" aria-expanded="false" aria-controls="shNav">' +
                            'Menu' +
                        '</button>') +


                    // HEADER NAVIGATION
                    '<nav class="sh-nav" id="shNav" aria-label="Main">' +

                        nav(

                            st
                                ? STAFF

                                : auth
                                    ? [
                                        ['index.html', 'Back to Home', 1]
                                    ]

                                : CUST.slice(0, -1).concat(

                                    SIGNED

                                        ? [
                                            ['#out', 'Sign out']
                                        ]

                                        : [
                                            ['activate.html', 'Get started'],
                                            ['signin.html', 'Sign in']
                                        ],

                                    CUST.slice(-1)

                                )

                        ) +

                    '</nav>' +

                '</div>' +

            '</header>' +


            // DEMO MODE NOTICE
            (C.demo !== false

                ? '<div class="demo-bar">Demo mode: sample data. OTP, property lookup and payments are not connected yet.</div>'

                : '');


        // INSERT HEADER INTO PAGE
        while (h.firstChild) {

            el.parentNode.insertBefore(h.firstChild, el);

        }

        el.remove();

    });


    // ==========================================
    // 6. SIGN OUT FUNCTION
    // ==========================================

    $('a[href="#out"]').forEach(function (a) {

        a.addEventListener('click', function (e) {

            e.preventDefault();

            S.clear();

            location.href = 'locations.html';

        });

    });


    // ==========================================
    // 7. MOBILE MENU BUTTON
    // ==========================================

    var t = document.querySelector('.sh-toggle');

    var n = document.getElementById('shNav');


    if (t) {

        t.addEventListener('click', function () {

            var o = n.classList.toggle('open');

            t.setAttribute('aria-expanded', o);

        });

    }


    // ==========================================
    // 8. WEBSITE FOOTER
    // ==========================================

    $('[data-site-footer]').forEach(function (el) {

        el.outerHTML =

            '<footer class="site-footer">' +

                '<div class="sf-in">' +


                    // FOOTER LOGO
                    '<a class="sf-logo" href="locations.html">' +

                        '<img src="assets/Frame@2x.png" alt="PICKUP" height="40">' +

                    '</a>' +


                    // FOOTER DESCRIPTION
                    '<span>Cleaner streets. Better living.</span>' +


                    // FOOTER NAVIGATION
                    '<nav>' +

                        '<a href="locations.html">Locations</a>' +

                        '<a href="reminders.html">Reminders</a>' +

                        '<a href="report.html">Report a missed pickup</a>' +

                    '</nav>' +


                    // COPYRIGHT
                    '<span>© ' + new Date().getFullYear() + ' PICKUP</span>' +


                '</div>' +

            '</footer>';

    });


    // ==========================================
    // 9. CUSTOMER INFORMATION
    // ==========================================

    var s = S.get();

    var fn = ((s.customer || {}).name || '')
        .trim()
        .split(/\s+/)[0];


    // Display customer's first name
    $('[data-bind=firstName]').forEach(function (e) {

        if (fn) {

            e.textContent = fn;

        }

    });


    // Display customer's house number
    $('[data-bind=house]').forEach(function (e) {

        if ((s.property || {}).house) {

            e.textContent = s.property.house;

        }

    });


    // ==========================================
    // 10. AUTOMATIC PICKUP DATE DISPLAY
    // ==========================================

    // Update dates using data-next attributes
    $('[data-next]').forEach(function (e) {

        e.textContent = fmt(
            next(e.dataset.next),
            e.dataset.fmt === 'long'
        );

    });


    // Update location card dates
    $('.location-card').forEach(function (c) {

        var d = c.querySelector('.pickup-time')
            .textContent.trim().split(/\s/)[0];

        var h = c.querySelector('.schedule-info h3');

        if (D.indexOf(d) > -1 && h) {

            h.textContent = fmt(next(d));

        }

    });


    // ==========================================
    // 11. TIME CONVERSION FUNCTIONS
    // ==========================================

    // Convert AM/PM time into minutes
    function mins(t) {

        var m = t.match(/(\d+):(\d+) (AM|PM)/);

        return (
            (m[1] % 12 + (m[3] === 'PM' ? 12 : 0)) * 60
        ) + Number(m[2]);

    }


    // Convert minutes into AM/PM time
    function hm(n) {

        var h = Math.floor(n / 60);
        var m = n % 60;

        return (
            ((h + 11) % 12 + 1) +
            ':' +
            ('0' + m).slice(-2) +
            ' ' +
            (h < 12 ? 'AM' : 'PM')
        );

    }


    // ==========================================
    // 12. ROUTE DETAILS ON PICKUP PAGE
    // ==========================================

    if (document.querySelector('.pickup-hero')) {

        var k = new URLSearchParams(location.search).get('route') ||
            s.route ||
            'aba';

        var r = R[k] || R.aba;


        // Select page elements
        var q = function (x) {

            return document.querySelector(x);

        };


        // Save selected route
        S.set({

            route: R[k] ? k : 'aba'

        });


        // Update route heading
        q('.hero-content h1').textContent = r[0];


        // Update pickup day
        q('.next-pickup h2').textContent = r[1];


        // Update pickup date
        q('.pickup-date').textContent = fmt(next(r[1]));


        // Update pickup time
        q('.next-pickup h3').textContent = r[2] + ' – ' + r[3];


        // Update reminder time
        q('[data-t=pre]').textContent = hm(mins(r[2]) - 30);


        // Update collection start time
        q('[data-t=start]').textContent = r[2];


        // Update collection end time
        q('[data-t=end]').textContent = r[3];


        // Update browser tab title
        document.title = 'PICKUP | ' + r[0] + ' collection';

    }


})();
