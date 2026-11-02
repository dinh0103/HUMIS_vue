<script setup>

</script>

<template>
  <section class="container">

    <header>
      <a href="index.html">
        <img src="@/assets/files/historyHeader.gif" alt="HUMIS project"/>
      </a>

      <img src="@/assets/files/histBooks01.jpg" alt="Books on a table"/>
    </header>

    <section class="middle">
      <div class="left-side">
        <nav class="left-nav">
          <a href="about-us.html" class="active">About us</a>
          <a href="#">Faculty &amp; staff</a>
          <a href="#">Undergraduate students</a>
          <a href="#">Graduate students</a>
          <a href="#">Courses &amp; syllabi</a>
          <a href="new-announcements.html">News &amp; announcements</a>
          <a href="friends-alumni.html">Friends &amp; alumni</a>
          <a href="contact-us.html">Contact us</a>
        </nav>

        <div class="login-links">
          <img src="@/assets/files/login-cis.gif" alt="Log into CIS"/>
          <img src="@/assets/files/login-humis.gif" alt="Log into HUMIS"/>
        </div>
      </div>

      <section class="inner">

        <nav class="drop-down-menu">
          Navigate:

          <label for="major-navigation">
            <select name="major-navigation" id="major-navigation">
              <option value="about-us.html">About us</option>
              <option value="#">Faculty &amp; staff</option>
              <option value="#">Undergraduate students</option>
              <option value="#">Graduate students</option>
              <option value="#">Courses &amp; syllabi</option>
              <option value="#">News &amp; announcements</option>
              <option value="#">Friends &amp; alumni</option>
              <option value="#">Contact us</option>
            </select>
          </label>
        </nav>

        <nav class="minor top">
          <a href="#">Campus directory</a>
          <a href="#">Department calendar</a>
          <a href="contact-us.html">Contact us</a>

          <a href="#">
            <img src="@/assets/files/u_small.gif" alt="U of U Logo"/>
          </a>
        </nav>

        <main>
          page contents would go here
        </main>

        <nav class="minor bottom">
          <a href="#">Disclaimer</a>
          <a href="#">Text only</a>
          <a href="#">Webmaster</a>
        </nav>

      </section>
    </section>

    <footer>
      380 SOUTH 1400 EAST | 211 C HALL | SALT LAKE CIT Y | UT | 84112 | PHONE 801.581.6121 | FAX 801.585.0580
    </footer>

  </section>
</template>

<style scoped>

</style>