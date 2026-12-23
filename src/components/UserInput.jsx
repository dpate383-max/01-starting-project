function UserInput() {
  return (
    <section id="user-input">
      <div className="input-group">
        <p>
          <label htmlFor="initial">Initial Investment</label>
          <input id="initial" type="number" />
        </p>
        <p>
          <label htmlFor="annual">Annual Investment</label>
          <input id="annual" type="number" />
        </p>
      </div>

      <div className="input-group">
        <p>
          <label htmlFor="return">Expected Return (%)</label>
          <input id="return" type="number" />
        </p>
        <p>
          <label htmlFor="duration">Duration (Years)</label>
          <input id="duration" type="number" />
        </p>
      </div>
    </section>
  );
}

export default UserInput;