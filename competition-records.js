// Verified scores and sources are archived in references/competition-records/result-sources.json.
(() => {
  const championships = [
    {
      year: 2013,
      results: [{
        title: '클래식 Sport 부문 우승',
        body: '한상준과 방울이가 D/A에서 64.5점으로 우승했습니다. 한국 팀이 Skyhoundz 월드챔피언십에서 거둔 첫 우승입니다.',
      }],
    },
    {
      year: 2016,
      results: [{
        title: '클래식 Sport 부문 2위',
        body: '한상준과 스냅이 월드챔피언십 Sport 부문에서 D/A 합계 60점으로 2위에 올랐습니다.',
      }],
    },
    {
      year: 2019,
      results: [
        {
          title: '디스크 도가손 페어 D/A 우승',
          body: '조영종과 한상준이 반려견 볼과 한 팀으로 출전해 페어 D/A에서 21.5점으로 우승했습니다.',
        },
        {
          title: '클래식 오픈 부문 3위',
          body: '윤청섭과 Eli가 프리스타일과 D/A 합계 94.5점으로 월드챔피언십 오픈 부문 3위에 올랐습니다.',
        },
      ],
    },
    {
      year: 2024,
      results: [{
        title: '디스크 도가손 프리스타일 우승',
        body: '윤청섭과 키스가 디스크 도가손 프리스타일에서 38점으로 우승했습니다.',
      }],
    },
    {
      year: 2026,
      results: [
        {
          title: '디스크 도가손 프리스타일 2위·3위',
          body: '이버금은 Petra와 출전한 프리스타일에서 39점으로 2위를 차지했습니다. Haku와 나선 마이크로독 프리스타일에서는 37.3점으로 3위에 올랐습니다.',
        },
        {
          title: '클래식 오픈 우승 · 마이크로독 Sport 3위',
          body: '김희원과 볼트가 프리스타일과 D/A 합계 96점으로 오픈 부문에서 우승했습니다. 이버금과 Haku는 마이크로독 Sport 부문에서 D/A 55.5점으로 3위에 올랐습니다.',
        },
        {
          title: '클래식 Sport 우승 · 마이크로독 오픈 2위',
          body: '김희원과 케샤가 Sport 부문에서 D/A 74점으로 우승했습니다. 이버금과 Haku는 마이크로독 오픈에서 프리스타일과 D/A 합계 90점으로 2위를 차지했습니다.',
        },
      ],
    },
  ];

  document.getElementById('world-result-list').innerHTML = championships.map(({ year, results }) => {
    const entries = results.map(({ title, body }) => `
      <div class="record-entry">
        <h4 class="record-entry-title">${title}</h4>
        <p>${body}</p>
      </div>`).join('');
    return `<article class="competition-record">
      <h3 class="record-event-label">${year}년 Skyhoundz 월드챔피언십</h3>
      <div class="record-entries">${entries}</div>
    </article>`;
  }).join('');
})();
