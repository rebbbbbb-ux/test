<template>
  <div class="welcome">
    <div class="content">
      <div class="header"> LiftX </div>
      <h1>Your journey,<br/> at your pace.</h1>
      <p>Feel more confident <br/> every time you move.</p>
    </div>
    <div class="start">
      <h2>Day 1</h2>
      <p> YOUR JOURNEY BEGINS</p>
      <button class="start-button" type="button"> Get Started -> </button>
      <p class="login">
        Already have an account?
        <button type="button">Log in</button>
      </p>
    </div>
  </div>
</template>

<style scoped lang = "scss">
.welcome {
  width: 100%;
  height: 100vh;
  background-image: url('../assets/background_welcome.png');
  background-size: cover;
  padding: 24px;
  font-family: 'Roboto';
  color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
</style>