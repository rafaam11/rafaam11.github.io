// Adds ko/en captions to the one-minute project film from its `film` record; script cues also work on file://.
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.FilmPlayer = api;
  if (root.document) {
    root.document.addEventListener('DOMContentLoaded', function () { api.mount(root.document, root.PortfolioData, root.VTTCue); });
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var tracks = [['ko', '한국어'], ['en', 'English']];

  function mount(doc, data, Cue) {
    if (!data || !Cue) return;
    var pageLocale = doc.body.getAttribute('data-lang') === 'en' ? 'en' : 'ko';
    Array.prototype.forEach.call(doc.querySelectorAll('video[data-film]'), function (video) {
      var project = data.projects.find(function (item) { return item.slug === video.getAttribute('data-film'); });
      if (!project || !project.film || video.textTracks.length) return;
      tracks.forEach(function (entry) {
        var track = video.addTextTrack('captions', entry[1], entry[0]);
        // Cues can only be added while the track is not disabled.
        track.mode = 'hidden';
        project.film[entry[0]].cues.forEach(function (cue) { track.addCue(new Cue(cue.start, cue.end, cue.text)); });
        track.mode = entry[0] === pageLocale ? 'showing' : 'disabled';
      });
    });
  }

  return { mount: mount };
});
