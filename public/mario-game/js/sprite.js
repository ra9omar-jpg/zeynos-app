(function() {
  if (typeof Mario === 'undefined')
    window.Mario = {};

  function getProcessed(url) {
    return resources.get(url) || null;
  }

  var Sprite = Mario.Sprite = function(img, pos, size, speed, frames, once) {
    this.pos = pos;
    this.size = size;
    this.speed = speed;
    this._index = 0;
    this.img = img;
    this.once = once;
    this.frames = frames;
    // singleImage: true means img is a standalone PNG (no sheet offsets)
    this.singleImage = (img.indexOf('zeynos/') !== -1);
  }

  // Alternate frame support for Zeynos animated sprites
  // Pass frames as array of image paths: ['zeynos/hero_idle.png', 'zeynos/hero_run.png']
  Mario.ZeynosSprite = function(imgFrames, size, speed) {
    this.imgFrames = imgFrames;
    this.size = size;
    this.speed = speed;
    this._index = 0;
    this.singleImage = true;
    // compat
    this.img = imgFrames[0];
    this.pos = [0,0];
    this.once = false;
    this.frames = [0];
  }

  Mario.ZeynosSprite.prototype = Object.create(Mario.Sprite.prototype);

  Mario.ZeynosSprite.prototype.update = function(dt) {
    this._index += this.speed * dt;
  }

  Mario.ZeynosSprite.prototype.render = function(ctx, posx, posy, vX, vY) {
    var max = this.imgFrames.length;
    var src = this.imgFrames[Math.floor(this._index) % max];
    var drawable = getProcessed(src);
    if (!drawable) return;
    ctx.drawImage(drawable, Math.round(posx - vX), Math.round(posy - vY), this.size[0], this.size[1]);
  }

  Sprite.prototype.update = function(dt, gameTime) {
    if (gameTime && gameTime == this.lastUpdated) return;
    this._index += this.speed*dt;
    if (gameTime) this.lastUpdated = gameTime;
  }

  Sprite.prototype.setFrame = function(frame) {
    this._index = frame;
  }

  Sprite.prototype.render = function(ctx, posx, posy, vX, vY) {
    // Single-image Zeynos sprite (no sheet offset)
    if (this.singleImage) {
      var drawable = getProcessed(this.img);
      if (!drawable) return;
      ctx.drawImage(drawable, Math.round(posx - vX), Math.round(posy - vY), this.size[0], this.size[1]);
      return;
    }

    var frame;
    if (this.speed > 0) {
      var max = this.frames.length;
      var idx = Math.floor(this._index);
      frame = this.frames[idx % max];
      if (this.once && idx >= max) {
        this.done = true;
        return;
      }
    } else {
      frame = 0;
    }

    var x = this.pos[0];
    var y = this.pos[1];
    x += frame * this.size[0];
    ctx.drawImage(
      resources.get(this.img),
      x + (1/3), y + (1/3),
      this.size[0] - (2/3), this.size[1] - (2/3),
      Math.round(posx - vX), Math.round(posy - vY),
      this.size[0], this.size[1]
    );
  }
})();
